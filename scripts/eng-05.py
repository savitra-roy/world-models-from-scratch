import numpy as np

class Value:
    def __init__(self,x,edges=()):
        self.x=float(x)
        self.edges=edges
        self.grad=0.
    def __add__(self,b):
        return Value(self.x+b.x,((self,1.),(b,1.)))
    def __mul__(self,b):
        return Value(self.x*b.x,((self,b.x),(b,self.x)))
    def backward(self):
        seen=set()
        order=[]
        def visit(node):
            if node in seen:
                return
            seen.add(node)
            for parent,_ in node.edges:
                visit(parent)
            order.append(node)
        visit(self)
        for node in order:
            node.grad=0.
        self.grad=1.
        for node in reversed(order):
            for parent,local in node.edges:
                parent.grad+=node.grad*local

def dense_pullback(X,W,G):
    return G@W.T,X.T@G,G.sum(axis=0)

# TESTS
x=Value(2)
u=x*x
loss=u*u+u
loss.backward()
assert x.grad==36
loss.backward()
assert x.grad==36
print("Shared gradient",x.grad)
X=np.array([[1.,2.],[3.,4.]])
W=np.array([[2.],[-1.]])
b=np.ones(1)
grad=dense_pullback(X,W,X@W+b)
def objective():
    return np.sum((X@W+b)**2)/2
for array,expected in zip((X,W,b),grad):
    for index in np.ndindex(array.shape):
        old=array[index]
        array[index]=old+1e-5
        plus=objective()
        array[index]=old-1e-5
        minus=objective()
        array[index]=old
        assert np.isclose((plus-minus)/2e-5,expected[index])
print("Weight gradient",grad[1].ravel(),"bias",grad[2])
