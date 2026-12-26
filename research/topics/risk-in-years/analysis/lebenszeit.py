"""Was relative Sterberisiken in Lebensjahren bedeuten. Eigene Rechnung mit einer Sterbetafel.
Daten: WHO Global Health Observatory (Sterbewahrscheinlichkeit je Altersgruppe) und HMD/UN (Lebenserwartung), beide über Our World in Data.
Annahmen: Geschlechter zusammen, Risiko je Altersgruppe konstant, ab 85 steigt es exponentiell so, dass die Lebenserwartung mit 80 stimmt.
Ein Risikoverhältnis gilt ab dem Startalter unverändert (Obergrenze: In Studien schrumpfen Effekte mit dem Alter meist)."""
import csv, math, re, sys
def rows(name): return list(csv.reader(open(name)))
def table(country='Germany', year='2021'):
    q=rows('probability-of-dying-by-age.csv'); r=next(x for x in q if x[0]==country and x[2]==year)
    h=[0.0]*121
    for label,p in zip(q[0][3:],r[3:]):
        a=[int(n) for n in re.findall(r'\d+',label)]; lo,hi=(0,0) if '<' in label else a
        n=hi-lo+1
        for x in range(lo,hi+1): h[x]=-math.log(1-float(p))/n
    # innerhalb der Gruppen glätten: log-linear zwischen den Gruppenmitten ab 30
    mids=[(lo+2.5,h[lo]) for lo in range(30,85,5)]
    raw=h[:]
    for x in range(33,83):
        i=max(j for j,(m,_) in enumerate(mids) if m<=x+.5); (a,b),(c,d)=mids[i],mids[min(i+1,len(mids)-1)]
        h[x]=b if c==a else math.exp(math.log(b)+(x+.5-a)/(c-a)*(math.log(d)-math.log(b)))
    e=rows('life-expectancy-at-different-ages.csv'); r2=next(x for x in e if x[0]==country and x[2]==year)
    known={45:float(r2[6]),65:float(r2[7]),80:float(r2[8])}
    lo,hi=0.02,0.25
    for _ in range(60):
        s=(lo+hi)/2
        for x in range(83,121): h[x]=h[82]*math.exp(s*(x-82))
        if 80+life(h,80)>known[80]: lo=s
        else: hi=s
    return h,known,s
def life(h,age,rr=1.0,until=999,start=None):
    start=age if start is None else start; S,t=1.0,0.0
    for x in range(age,121):
        m=h[x]*(rr if start<=x<until else 1); t+=S*(1-math.exp(-m))/m if m else S; S*=math.exp(-m)
    return t
def dead(h,age,n,rr=1.0): return 1-math.exp(-sum(h[age:age+n])*rr)
if __name__=='__main__':
    for c in ('Germany','Spain','United States'):
        h,k,s=table(c); print(c,'Prüfung: Modell/Quelle',{a:(round(a+life(h,a),2),round(v,2)) for a,v in k.items()},'Anstieg ab 82:',round(s,3))
    h,k,s=table()
    xs=range(40,83); ys=[math.log(h[x]) for x in xs]; mx=sum(xs)/len(xs); my=sum(ys)/len(ys)
    b=sum((x-mx)*(y-my) for x,y in zip(xs,ys))/sum((x-mx)**2 for x in xs)
    print('Anstieg des Risikos je Jahr, 40 bis 82: %.1f %%, Verdopplung alle %.1f Jahre'%((math.exp(b)-1)*100,math.log(2)/b))
    print('\nGewonnene Jahre, Wirkung lebenslang ab Alter'); print('RR',*(30,50,65,80),sep='\t')
    for rr in (.95,.9,.8,.7,.5): print(rr,*(round(life(h,a,rr)-life(h,a),1) for a in(30,50,65,80)),sep='\t')
    print('\nWirkung nur 10 Jahre lang, danach wieder wie vorher, in Monaten')
    for rr in (.9,.8,.7,.5): print(rr,*(round(12*(life(h,a,rr,a+10)-life(h,a)),1) for a in(30,50,65,80)),sep='\t')
    print('\nTote je 1000 in 10 Jahren ohne/mit'); 
    for rr in (.9,.8,.7): print(rr,*(f'{1000*dead(h,a,10):.0f}/{1000*dead(h,a,10,rr):.0f}' for a in(30,50,65,80)),sep='\t')
    print('\nSpäter Start: RR 0,8 ab 50, 60, 70, 80, gerechnet für heute 50-Jährige:',[round(life(h,50,.8,start=s0)-life(h,50),2) for s0 in(50,60,70,80)])
    print('Bis 60, 70, 80 durchgehalten, ab 50:',[round(life(h,50,.8,until=u)-life(h,50),2) for u in(60,70,80,999)])
    print('Wer lebt länger? Chance gegenüber gleich altem Zwilling 1/(1+RR):',{rr:round(100/(1+rr),1) for rr in(.9,.8,.7,.5,1/2.7)})
    # Streuung des Sterbealters
    for a in(50,65):
        S=1;q=[]
        for x in range(a,121):
            d=S*(1-math.exp(-h[x]));q.append((x+.5,d));S-=d
        cum=0;out={}
        for x,d in q:
            for p in(.1,.25,.5,.75,.9):
                if cum<p<=cum+d: out[p]=x
            cum+=d
        print('Sterbealter ab',a,out)
    print('Risikoalter gegen verlorene Jahre mit 50: RR',{rr:(round(math.log(rr)/b,1),round(10*math.log(rr),1),round(life(h,50)-life(h,50,rr),1)) for rr in(1.1,1.2,1.35,1.5,2,2.7)})
    print('dasselbe mit 70',{rr:(round(math.log(rr)/b,1),round(life(h,70)-life(h,70,rr),1)) for rr in(1.35,2,2.7)})
