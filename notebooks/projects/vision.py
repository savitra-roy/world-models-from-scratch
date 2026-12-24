"""Learn action-conditioned motion from pairs of one-hot images."""
import numpy as np
from itertools import product
def batch():
    # A camera sees one bright pixel on a rail of length 11.
    x,v,a = np.array(list(product(range(2,9),[-1,0,1],
                                 [-1,0,1]))).T
    eye = np.eye(11)
    now = eye[x]
    prev = eye[x-v]
    frames = np.hstack([prev,now])
    y = eye[x+v+a]
    return x,v,a,frames,y

def run(memory=True,command=True):
    x,v,a,F,Y = batch()
    if not memory:
        F = F[:,11:]
    # A linear readout of a one-hot image returns its lit index.
    z = np.arange(11)
    H = (F.reshape(len(F),-1,11) @ z)
    U = a if command else np.zeros_like(a)
    H = np.column_stack([H,U,np.ones(len(x))])
    train = x%2==0
    W = np.linalg.lstsq(H[train],(Y @ z)[train],
                         rcond=None)[0]
    pred = H[~train] @ W
    true = (Y @ z)[~train]
    forecasts = pred.reshape(-1,3)
    outcomes = true.reshape(-1,3)
    costs = (outcomes-5)**2
    pick = ((forecasts-5)**2).round(8).argmin(1)
    loss = costs[np.arange(len(pick)),pick]
    return np.mean((pred-true)**2), np.mean(loss-costs.min(1))

if __name__=='__main__':
    for history,act in product([True,False],repeat=2):
        print(history,act,np.round(run(history,act),6))
