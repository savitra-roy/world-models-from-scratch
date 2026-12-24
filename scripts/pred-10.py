import numpy as np

def train(X,steps=100):
    # A student sees only the background. The teacher sees both signs.
    student=np.array([[.8],[0.]])
    teacher=np.array([[1.],[.5]])
    predictor=np.array([[.7]])
    context=X.copy()
    context[:,1]=0.
    for step in range(steps):
        H=context@student
        T=X@teacher
        E=H@predictor-T
        dW=H.T@E/len(X)
        dS=context.T@(E@predictor.T)/len(X)
        predictor-=.1*dW
        student-=.1*dS
        teacher=.9*teacher+.1*student
    Z=context@student
    return Z,float(np.mean((Z@predictor-X@teacher)**2))

# TESTS
X=np.array([[-1.,-1.],[-1.,1.],[1.,-1.],[1.,1.]])
Z,mse=train(X)
# Optimal empirical decision for each distinct code.
def accuracy(Z):
    return sum(max(np.sum(X[Z[:,0]==z,1]==a) for a in (-1,1))
               for z in np.unique(Z))/len(X)
assert mse<1e-6 and Z.var()>.1
assert accuracy(Z)==.5 and accuracy(X[:,1:])==1.
print("Prediction MSE %.3g, variance %.4f, accuracy %.2f"%(mse,Z.var(),accuracy(Z)))
