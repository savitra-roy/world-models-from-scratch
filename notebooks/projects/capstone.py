"""Held-out control test. Python 3 and NumPy. No network access."""
from itertools import product
import numpy as np

def observations(s):
    # Two measured positions plus nonlinear sensor readings.
    x, v = s.T
    return np.column_stack([x-v, x, np.cos(x), np.sin(x), v*v])

def fit(seed, n=640):
    r = np.random.default_rng(seed)
    s = r.normal(size=(n, 2))
    u = r.integers(-1, 2, size=(n, 1))
    y = advance(s, u[:, 0], 1.)
    O = observations(s)
    # Linear state readout uses privileged labels in this supervised baseline.
    E = np.linalg.lstsq(O, s, rcond=None)[0]
    z = O @ E
    target = observations(y) @ E
    H = np.column_stack([z, u])
    W = np.linalg.lstsq(H, target, rcond=None)[0]
    return E, W

def advance(s, a, gain):
    v = s[:, 1] + gain*a
    return np.column_stack([s[:, 0]+v, v])

def choose(s, E, W, gain, h, method):
    plans = np.array(list(product((-1,0,1), repeat=h)))
    z = observations(s) @ E
    if method == 'oracle':
        z = s.copy()
    if method == 'blind':
        z[:, 1] = 0
    z = np.repeat(z, len(plans), axis=0)
    A = np.tile(plans, (len(s), 1))
    for a in A.T:
        if method == 'oracle':
            z = advance(z, a, gain)
        else:
            z = np.column_stack([z, a]) @ W
    costs = (z*z).sum(1) + .05*(A*A).sum(1)
    scores = costs.reshape(len(s), -1)
    best = scores.round(9).argmin(1)
    return plans[best, 0]

def run(seed, gain, horizon, method):
    E, W = fit(seed)
    rng = np.random.default_rng(seed+500)
    s = rng.integers(-3, 4, (100, 2)).astype(float)
    effort = np.zeros(len(s))
    for _ in range(6):
        a = choose(s, E, W, gain, horizon, method)
        s = advance(s, a, gain)
        effort += a*a
    energy = (s*s).sum(1)
    return (energy+.05*effort).mean(), (energy<.01).mean()

def report():
    for gain in [1., 1.5]:
        for h, name in [(1,'learned'),(3,'learned'),
                        (3,'blind'),(3,'oracle')]:
            runs = [run(seed,gain,h,name) for seed in range(5)]
            avg = np.mean(runs,axis=0)
            print(gain,h,name, *np.round(avg,4))
if __name__ == '__main__':
    report()
