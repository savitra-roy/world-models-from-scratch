from pathlib import Path
import contextlib,io,json,sys
contracts={
'math-02':'Implement decoder(C,D) returning a decoder or None and a kernel basis. Use float64 arrays of shape (m,n) and (r,n). Verify both the factorisation and nullity.',
'eng-05':'Implement Value(x), addition, multiplication and backward() for a scalar DAG, and dense_pullback(X,W,G) returning input, weight and bias gradients. Check repeated backward calls.',
'pred-10':'Implement train(X,steps=100) on all four pairs of signs. Hide the second column from the student. Return a (4,1) feature and scalar mean squared prediction error. Evaluate the best decision per code.',
'ctrl-06':'Implement plan(p,gamma=.9,tol=1e-9) returning the action index and value at the initial decision in the chapter risk example. Verify the selected policy using a linear solve.'}
for key,contract in contracts.items():
    code=Path('scripts',key+'.py').read_text(encoding='utf-8-sig')
    body,tests=code.split('# TESTS')
    output=io.StringIO()
    with contextlib.redirect_stdout(output):
        exec(compile(code,key,'exec'),{})
    print(key,output.getvalue())
    for kind in ['exercises','solutions']:
        solved=kind=='solutions'
        source=code if solved else 'import numpy as np\n# Implement the contract above, then run these checks.\n'+tests
        cells=[dict(cell_type='markdown',metadata={},source=contract+'\n\nExpected checks in the reference implementation\n\n    '+output.getvalue().replace('\n','\n    ')),
               dict(cell_type='code',metadata={},source=source,execution_count=1 if solved else None,outputs=[dict(output_type='stream',name='stdout',text=output.getvalue())] if solved else [])]
        book=dict(nbformat=4,nbformat_minor=4,metadata={'kernelspec':dict(name='python3',language='python',display_name='Python 3')},cells=cells)
        Path('notebooks',kind,key+'.ipynb').write_text(json.dumps(book,indent=2),encoding='utf8')
