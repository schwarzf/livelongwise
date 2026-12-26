import math
from lebenszeit import *
h,k,s=table()
# 1. Gewinn INNERHALB einer Studie gegen Gewinn über das ganze Leben
def window(a,n,rr): 
    def t(r):
        S,x=1.0,0.0
        for y in range(a,a+n):
            m=h[y]*r; x+=S*(1-math.exp(-m))/m; S*=math.exp(-m)
        return x
    return 365.25*(t(rr)-t(1))
print('Tage Gewinn während einer Studie, RR 0,9:',{(a,n):round(window(a,n,.9),1) for a in(55,65,75) for n in(3,5,10)})
print('dieselben Menschen lebenslang, Jahre:',{a:round(life(h,a,.9)-life(h,a),2) for a in(55,65,75)})
# 2. Wirkung lässt mit dem Alter nach: linear in log(RR) von vollem Wert mit 50 auf null mit 90
def fade(a,rr,zero=90):
    S,t=1.0,0.0
    for x in range(a,121):
        w=max(0,min(1,(zero-x)/(zero-50))); m=h[x]*rr**w; t+=S*(1-math.exp(-m))/m; S*=math.exp(-m)
    return t-life(h,a)
print('Nachlassende Wirkung, Jahre ab 50 / 65:',{rr:(round(fade(50,rr),1),round(fade(65,rr),1)) for rr in(.9,.8,.7,.5)})
print('Anteil, der bei Start 60 statt 50 bleibt (nachlassend / gleichbleibend):',end=' ')
def fadestart(rr,st):
    S,t=1.0,0.0
    for x in range(50,121):
        w=max(0,min(1,(90-x)/40)); m=h[x]*(rr**w if x>=st else 1); t+=S*(1-math.exp(-m))/m; S*=math.exp(-m)
    return t-life(h,50)
print([round(fadestart(.8,st)/fadestart(.8,50),2) for st in(60,70,80)],[round((life(h,50,.8,start=st)-life(h,50))/(life(h,50,.8)-life(h,50)),2) for st in(60,70,80)])
# 3. Halbierung: Anteil des Zufalls. Zwei gleich alte Menschen mit gleichem Risiko: mittlerer Abstand der Sterbealter
S=1;d=[]
for x in range(50,121): p=S*(1-math.exp(-h[x])); d.append((x+.5,p)); S-=p
T=sum(p for _,p in d); print('Mittlerer Abstand zweier gleicher 50-Jähriger: %.1f Jahre'%(sum(p*q*abs(a-b) for a,p in d for b,q in d)/T/T))
# 4. Länder als Gegenprobe
for c in('Spain','United States'):
    g,_,_=table(c); print(c,'RR 0,8 ab 50:',round(life(g,50,.8)-life(g,50),2))
