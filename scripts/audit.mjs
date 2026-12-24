import {writeFileSync,existsSync} from 'node:fs'
import {createRequire} from 'node:module'
const course=createRequire(import.meta.url)('../course.json')
const units=[
['Proofs, relations and equivalence classes','Vector spaces, bases and linear maps','Rank, orthogonal projection and pseudoinverses','Spectral theory, SVD, PCA and conditioning','Limits, Jacobians and Taylor error','Fréchet derivatives and matrix backpropagation','Probability spaces and conditional Gaussian laws','LLN, CLT, likelihood and hypothesis testing','Convexity, descent, momentum, adaptive methods and KKT','Entropy, divergence, data processing and bottlenecks','ODEs, linearisation and Lyapunov stability','Markov processes and Kalman filtering','Metric geometry and representation collapse','Interventions and identifiability','Bayesian inference, ELBO and Monte Carlo','Contractions, rollout error and uncertainty'],
['Python abstractions and functional design','Algorithms, recursion and dynamic programming','Floating point, strides and broadcasting','CPU memory, processes, threads and async I/O','Scalar and tensor automatic differentiation','Optimisers, normalisation and convolution','Framework state, training and numerical checks','Multihead attention, Transformers and ViTs','Tokenisation, language modelling and decoding','CUDA, tiling and roofline analysis','Online softmax, FlashAttention and checkpointing','Mixed precision, parallelism and collectives','Simulation, trajectories and replay','Video sampling and multimodal alignment','Distributed world-model training and profiling','Deployment, benchmarking and reproducibility'],
['Risk, generalisation and sufficiency','Linear models, MLPs and regularisation','Gradient propagation and optimisation','Convolution and residual networks','Attention and visual Transformers','Autoregressive likelihood and sequence models','InfoNCE, SimCLR and MoCo','BYOL, SimSiam, DINO, VICReg and Barlow Twins','Energy models and predictive coding','Joint-embedding prediction and masking','Video prediction and interventions','VAEs, flows and diffusion','Shared and modality-specific representations','Object factorisation and composition','Hierarchies, persistent memory and temporal consistency','Ablations, causal evaluation and reproduction'],
['Physical states, forces and measurement','Numerical integration and stability','Transfer functions and system identification','Observability, reachability, PID and LQR','MDPs, partial observation and belief states','Bellman operators and dynamic programming','Monte Carlo, TD, SARSA, Q-learning and DQN','Policy gradients, REINFORCE, actor-critic, PPO and SAC','Offline RL, exploration, robust MPC, CEM and tree search','World Models, PlaNet and RSSMs','Dreamer and imagined policy updates','MuZero and TD-MPC','Goal-conditioned JEPA planning','Options, skills and intrinsic motivation','Active perception and autonomous agents','Closed-loop learned dynamics capstone']]
const order=[[0,1,2,3,4,5,8,6,7,9,14,10,11,13,12,15],[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]]
let audit='# Curriculum audit\n\nCounts refer to the original JSON. Introduction counts exclude examples. Repetition counts refer to explicitly labelled grid questions.\n\n'
let toc='# Graduate curriculum\n\nThe six-month path prioritises CORE sections. ADVANCED and RESEARCH extend beyond that budget. Sequence below is editorial. URLs and existing exam associations retain original IDs.\n'
let status='# Graduate edition status\n\nLegacy chapters remain available. Drafted indicates an incomplete teaching unit. No draft has passed the ten-dimension acceptance review.\n\n'
for(const [k,b] of course.books.entries()){
 toc+='\n## '+['Mathematical Foundations','Computer Science, Engineering and Systems','Machine Learning, Predictive Learning and Representation Learning','Reinforcement Learning, Dynamics, Planning and Control'][k]+'\n'
 let semester=0
 for(const [position,i] of order[k].entries()){
 const c=b.chapters[i]
 const next=1+[ [4,7,11],[4,9,12],[5,8,12],[4,7,9] ][k].filter(n=>position>=n).length
 if(semester!==next){semester=next;toc+='\n### Semester '+next+'\n\n'}
 toc+='- '+c.id+' — '+units[k][i]+'\n'
 audit+='- '+c.id+' · '+c.intro.trim().split(/\s+/).length+' introductory words · '+c.practice.filter(q=>/grid test/i.test(q.question)).length+' grid problems · '+c.program.code.split('\n').length+' program lines\n'
 status+='- '+c.id+' — '+(['math-02','eng-05','pred-10','ctrl-06'].includes(c.id)?'Drafted':'Not started')+' · '+units[k][i]+'\n'
 }}
writeFileSync('AUDIT.md',audit)
writeFileSync('CURRICULUM.md',toc)
if(!existsSync('CONTENT_STATUS.md'))writeFileSync('CONTENT_STATUS.md',status)

