"""Was relative Sterberisiken in Lebensjahren bedeuten. Eigene Rechnung mit der amtlichen Sterbetafel 2024 (Eurostat, siehe sterbetafel.py).
Zwei Szenarien, keine Grenzen: „bleibt“ = das Risikoverhältnis gilt unverändert bis zum Tod. „lässt nach“ = log(RR) sinkt vom Startalter bis 90 gleichmäßig auf null.
Über dem höchsten Tafelalter steigt das Risiko exponentiell so, dass die dort angegebene Restlebenszeit getroffen wird."""
import csv, math
END=121
def life(h,age,f=lambda x:1.0,upto=END):
    S,t=1.0,0.0
    for x in range(age,upto):
        m=h[x]*f(x); t+=S*(1-math.exp(-m))/m; S*=math.exp(-m)
    return t
def table(geo='DE'):
    r=[x for x in csv.DictReader(open('sterbetafel.csv')) if x['land']==geo and float(x['sterbewahrscheinlichkeit'])<1]
    q={int(x['alter']):float(x['sterbewahrscheinlichkeit']) for x in r}; e={int(x['alter']):float(x['restlebenszeit']) for x in r}; top=max(q)
    h=[-math.log(1-q[a]) if a in q else 0.0 for a in range(END)]; lo,hi=0.0,0.3
    for _ in range(60):
        s=(lo+hi)/2
        for x in range(top+1,END): h[x]=h[top]*math.exp(s*(x-top))
        if life(h,top)>e[top]: lo=s
        else: hi=s
    return h,e,top
keep=lambda rr,start=0,until=END:(lambda x:rr if start<=x<until else 1)
fade=lambda rr,start,zero=90,begin=0:(lambda x:rr**max(0,min(1,(zero-x)/(zero-start))) if x>=begin else 1)
def outlive(h,age,f):
    """Chance, einen sonst gleichen, gleich alten Menschen ohne die Maßnahme zu überleben."""
    A=B=1.0; p=0.0
    for x in range(age,END):
        a,b=h[x]*f(x),h[x]; p+=A*B*b/(a+b)*(1-math.exp(-a-b)); A*=math.exp(-a); B*=math.exp(-b)
    return p
if __name__=='__main__':
    for g in('DE','ES','SE','FR'):
        h,e,top=table(g); print(g,'höchstes Tafelalter',top,'Restlebenszeit Modell/amtlich',{a:(round(life(h,a),1),e[a]) for a in(50,65,80)})
    h,e,top=table(); G=lambda a,f:life(h,a,f)-life(h,a)
    print('\nRR | ab 50 bleibt | ab 50 lässt nach | ab 65 bleibt | ab 65 lässt nach | nur 10 Jahre ab 50 (Monate)')
    for rr in(.9,.8,.7,.5): print(rr,*(round(v,1) for v in(G(50,keep(rr)),G(50,fade(rr,50)),G(65,keep(rr)),G(65,fade(rr,65)),12*G(50,keep(rr,until=60)))),sep=' | ')
    print('\nTote je 1000 in zehn Jahren, ohne / RR 0,8:',{a:tuple(round(1000*(1-math.exp(-sum(h[a:a+10])*r))) for r in(1,.8)) for a in(30,50,65,80)})
    print('Start später, heute 50, RR 0,8, bleibt:',{s:round(G(50,keep(.8,s)),1) for s in(50,60,70,80)},'lässt nach:',{s:round(G(50,fade(.8,50,begin=s)),2) for s in(50,60,70)})
    print('Halbe Verzerrung (RR 0,8 wird 0,89): bleibt',round(G(50,keep(.8**.5)),1),'lässt nach',round(G(50,fade(.8**.5,50)),1))
    print('Überlebt den gleichen Menschen, von 100, RR 0,8 ab 50: bleibt',round(100*outlive(h,50,keep(.8)),1),'lässt nach',round(100*outlive(h,50,fade(.8,50)),1),'nur zehn Jahre',round(100*outlive(h,50,keep(.8,until=60)),1))
    d=[];S=1.0
    for x in range(50,END): p=S*(1-math.exp(-h[x])); d.append((x+.5,p)); S-=p
    T=sum(p for _,p in d); print('Mittlerer Abstand zweier gleicher 50-Jähriger: %.1f Jahre'%(sum(p*q*abs(a-b) for a,p in d for b,q in d)/T/T))
    xs=list(range(40,85)); ys=[math.log(h[x]) for x in xs]; mx,my=sum(xs)/len(xs),sum(ys)/len(ys); b=sum((x-mx)*(y-my) for x,y in zip(xs,ys))/sum((x-mx)**2 for x in xs)
    print('Anstieg des Risikos je Lebensjahr %.1f %%, Verdopplung alle %.1f Jahre'%(100*(math.exp(b)-1),math.log(2)/b))
    print('Risiko 35 % höher: mit 50',round(-G(50,keep(1.35)),1),'mit 70',round(-G(70,keep(1.35)),1),'verlorene Jahre')
    print('\nStudie gegen Leben, RR 0,9 ab 65: Tage innerhalb von fünf Jahren',round(365.25*(life(h,65,keep(.9),70)-life(h,65,upto=70)),1),'lebenslang Jahre',round(G(65,keep(.9)),1))
    # Reste nach dem Aufhören: Schutz halbiert sich alle zehn Jahre. Zeigt, wie stark „früh gegen spät“ von der Annahme abhängt.
    rest=lambda x:.8 if 40<=x<60 else .8**(.5**((x-60)/10)) if x>=60 else 1
    print('RR 0,8, gerechnet ab 40: nur 40 bis 60, Wirkung endet sofort',round(G(40,keep(.8,40,60)),1),'Rest halbiert sich alle 10 Jahre',round(G(40,rest),1),'ab 60 bis zum Ende',round(G(40,keep(.8,60)),1))
