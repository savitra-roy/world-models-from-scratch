import numpy as np

def decoder(C,D):
    # Right singular vectors after the numerical rank span the kernel.
    _,s,Vt=np.linalg.svd(C,full_matrices=True)
    threshold=max(C.shape)*np.finfo(float).eps*s[0]
    rank=np.count_nonzero(s>threshold)
    kernel=Vt[rank:].T
    if not np.allclose(D@kernel,0,atol=1e-10):
        return None,kernel
    return D@np.linalg.pinv(C),kernel

# TESTS
C=np.array([[1.,1.,0.],[0.,1.,1.]])
D=np.array([[1.,0.,-1.]])
G,N=decoder(C,D)
assert np.allclose(G@C,D) and np.allclose(C@N,0)
assert decoder(C,np.array([[1.,0.,1.]]))[0] is None
print("Decoder",G.round(6),"nullity",N.shape[1])
for h in (1.,.5,.25):
    H=np.array([[1.,0.],[1.,h]])
    inverse=np.linalg.solve(H,np.eye(2))
    # Identity observation noise covariance.
    variance=(inverse@inverse.T)[1,1]
    assert np.isclose(variance,2/h**2)
    print("interval",h,"velocity variance",variance)
