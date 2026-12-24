"""A shared encoder trained on latent prediction. Run with NumPy."""
import numpy as np

def train(seed, weight):
    rng = np.random.default_rng(seed)
    S = rng.normal(size=(512,2))
    A = rng.integers(-1,2,(512,1))
    v = S[:,1:2] + A
    Y = np.hstack((S[:,:1]+v, v))
    n = 400
    X, U, T = S[:n], A[:n], Y[:n]
    E = np.eye(2) + rng.normal(size=(2,2))*.2
    W = rng.normal(size=(3,2))*.1
    for _ in range(2000):
        Z = X @ E
        H = np.hstack((Z,U))
        R = H @ W - T @ E
        B = Z-Z.mean(axis=0)
        C = B.T @ B/n - np.eye(2)
        dR = R/n
        dW = H.T @ dR
        dZ = dR @ W[:2].T + 4*weight*B @ C/n
        dE = X.T @ dZ - T.T @ dR
        W -= .04*dW
        E -= .04*dE
    return S[n:], A[n:], Y[n:], E, W

def evaluate(seed, weight):
    S,A,Y,E,W = train(seed,weight)
    err = np.hstack((S @ E, A)) @ W - Y @ E
    cmd = np.array([-1,0,1])
    v = S[:,1:] + cmd
    truth = np.stack([S[:,:1]+v,v],axis=2)
    pred = (S @ E @ W[:2])[:,None,:]+cmd[:,None]*W[2]
    cost = (truth**2).sum(2)
    winner = cost.argmin(1)
    def assess(z):
        pick = (z**2).sum(2).argmin(1)
        return int((pick==winner).sum()), float(
            cost[np.arange(len(S)),pick].mean())
    print(seed,weight,(err**2).mean(),np.linalg.svd(
        E,compute_uv=False))
    for z in [pred,truth @ E,pred @ np.linalg.pinv(E),truth]:
        print(assess(z))

if __name__ == '__main__':
    for seed in [4,0,1,2,3]:
        for weight in [.1,1.]:
            evaluate(seed,weight)
