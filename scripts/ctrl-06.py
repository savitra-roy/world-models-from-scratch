import numpy as np

def plan(p,gamma=.9,tol=1e-9):
    # States: decision, successful absorbing, zero absorbing.
    # Actions: safe, risky. The two actions coincide after absorption.
    P=np.array([[[0.,0.,1.],[0.,p,1-p]],
                [[0.,1.,0.],[0.,1.,0.]],
                [[0.,0.,1.],[0.,0.,1.]]])
    R=np.array([[4.5,0.],[1.,1.],[0.,0.]])
    assert 0<=gamma<1 and np.all(P>=0) and np.allclose(P.sum(2),1)
    v=np.zeros(3)
    for _ in range(10000):
        q=R+gamma*(P@v)
        updated=q.max(1)
        if np.max(np.abs(updated-v))<=(1-gamma)*tol:
            policy=q.argmax(1)
            rows=np.arange(len(v))
            exact=np.linalg.solve(np.eye(len(v))-gamma*P[rows,policy],R[rows,policy])
            assert np.max(np.abs(v-exact))<=tol
            return policy[0],exact[0]
        v=updated
    raise RuntimeError("Residual criterion unmet")

# TESTS
for p,action,value in [(.4,0,4.5),(.6,1,5.4)]:
    chosen,estimate=plan(p)
    assert chosen==action and np.isclose(estimate,value)
    print("p",p,"action",chosen,"value",round(estimate,4))
