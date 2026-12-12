import numpy as np
from scipy import signal
from scipy.io.wavfile import write
R=48000
rng=np.random.default_rng(433)
out=np.zeros((90*R,2))
pi=2*np.pi
def T(d):return np.arange(int(R*d))/R
def place(start,y,p=0):
 i=round(start*R)
 if i<0:y=y[-i:];i=0
 if i>=len(out):return
 z=out[i:i+len(y)];z+=y[:len(z),None]*np.sqrt([1-p,1+p])
def noise(t,lo,hi):
 y=signal.sosfilt(signal.butter(2,[lo,hi],'bandpass',fs=R,output='sos'),rng.standard_normal(len(t)))
 return y/y.std()
def note(at,m,amp,kind,p=0):
 f=440*2**((m-69)/12)
 if kind==0:
  t=T(2.4);v=pi*f*t
  y=(np.sin(v)+.42*np.sin(2.001*v)*np.exp(-3*t)+.18*np.sin(3.008*v)*np.exp(-8*t)+.075*np.sin(5.11*v)*np.exp(-12*t))*np.exp(-3.3*t)*(1-np.exp(-300*t))
 elif kind==1:
  t=T(4.4);v=pi*f*t+.012*np.sin(31*t)
  y=(np.sin(v)+.45*np.sin(1.003*v)+.25*np.sin(2.001*v)+.08*np.sin(3.004*v))*np.minimum(1,t/.65)*np.minimum(1,(4.4-t)/1.5)
 else:
  t=T(2.95);v=pi*f*t
  y=(np.sin(v)+.35*np.sin(2*v)+.12*np.sin(3*v))*np.exp(-1.32*t)*(1-np.exp(-23*t))
 place(at,y*amp,p)
chords=[[38,53,57,60,64],[34,53,57,62,65],[41,53,57,60,67],[36,52,55,60,62],[31,50,53,58,62],[33,52,55,61,64]]
seq=[0,1,2,3,0,4,1,5,0,4,1,2,3,4,0,1,3,4,5,0,1,2,3,0,4,1,5,4,5,0]
for j,c in enumerate(seq):
 a=j*3;ch=chords[c]
 note(a,ch[0],.16,2)
 for i,m in enumerate(ch[1:]):note(a-.25+.034*i,m,.026 if j<9 or j>18 else .039,1,[-.65,.43,-.23,.66][i])
 for i,k in enumerate([1,3,2,4,3,2,4,2]):
  if (9<=j<15 and i%2) or (j in [0,8,19,27,29] and i>3):continue
  note(a+.375*i+.004*rng.random(),ch[k]+(12 if i in (3,6) else 0),[.123,.042,.062,.074,.09,.04,.055,.04][i],0,.44*np.sin(i*2))
  if j not in [0,9,10,11,27,29]:
   t=T(.072);place(a+.375*i,noise(t,2300,7900)*np.exp(-64*t)*(.034 if i%2 else .018),.34*(-1)**i)
 if j in [2,6,12,16,20,24,28,29]:
  for i,q in enumerate([3,4,2]):note(a+[0,.75,1.125][i],ch[q]+12,.095,0,-.24)
 if j in range(2,27) and j not in [10,11,12]:
  for step in (0,1.5):
   t=T(.42);place(a+step,.135*np.sin(pi*(54*t+2.6*(1-np.exp(-32*t))))*np.exp(-11*t))
for delay,g in [(0.188,.13),(.377,.11),(.565,.08),(.749,.049),(.888,.046)]:
 d=int(delay*R);out[d:]+=out[:-d,::-1]*g
for j in range(30):
 a=3*j
 if j:
  t=T(.37);place(a-.29,.069*noise(t,200,2700)*np.sin(np.pi*t/.37)**2*(.76+.2*np.sin(t*143)),.32*(-1)**j)
 t=T(.16);place(a+.19,.063*noise(t,420,4900)*np.exp(-26*t)*np.sin(t*113)**2,-.25)
 if j in [0,1,23,24,25,27,29]:
  for q in [.08,.32] if j==0 else [.39]:
   t=T(.34);place(a+q,.22*(np.sin(pi*177*t)+.65*np.sin(pi*282*t)+.49*noise(t,290,3800))*np.exp(-23*t))
 if j in [4,5,7,8,12,13,16,19,21,22]:
  t=T(.83);place(a+.44,.039*noise(t,1350,5700)*np.sin(29*t)**4*np.sin(np.pi*t/.83),.35)
 if j in [2,9,15,20,28]:
  t=T(1.6);place(a,.22*np.sin(pi*(49*t+6*(1-np.exp(-13*t))))*np.exp(-3*t))
 if j==20:
  for i in range(4):
   t=T(.3);place(a+.3+i*.63,.132*noise(t,100,800)*np.exp(-14*t),(-1)**i*.48)
out[-R:]*=np.linspace(1,0,R)[:,None]
write('public/score.wav',R,(np.tanh(out)*28700).astype('int16'))
