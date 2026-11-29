import json
import os
VO_DIR = os.environ.get('VO_DIR', 'vo')
vo = json.load(open(f'{VO_DIR}/durations.json'))
order = ["intro","what","overview","concept","design","engineering","printing","reinforce","finish","benefits","end"]
lead = {"intro": 1.0}
tail = {"end": 1.8, "overview": 1.0}
mins = {"intro":5.6,"what":9.0,"overview":3.9,"concept":5.0,"design":6.2,"engineering":6.6,"printing":5.8,"reinforce":5.4,"finish":4.6,"benefits":5.8,"end":6.0}
def plan():
    out=[]; start=0.0
    for k in order:
        l = lead.get(k,0.5); D = max(mins[k], l + vo[k] + tail.get(k,0.8))
        D = round(D*30)/30
        out.append({"name":k,"D":D,"start":start,"vo_at":start+l})
        start += D
    return out
if __name__=="__main__":
    p=plan(); print(json.dumps(p,indent=0)); print("total",sum(s['D'] for s in p))
