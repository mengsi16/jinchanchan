"""Run python sync.py to refresh S19 data while still published by Tencent."""
import json
from pathlib import Path
from urllib.request import urlopen
import sys
root = Path(__file__).resolve().parent
def get(name, cache):
    if '--cached' in sys.argv:
        raw = (root/cache).read_bytes()
    else:
        with urlopen(f'https://game.gtimg.cn/images/lol/act/img/tft/js/{name}.js',timeout=30) as r:
            raw = r.read()
    data = json.loads(raw)
    if data['season'] != '2026.S19':
        raise ValueError('Source is no longer S19. Keeping local data.')
    return data
source = get('chess','data2.tmp')
heroes = {}
traits = {}
items = {}
for key, folder, cache in [('race','origins','data3.tmp'),('job','classes','data4.tmp')]:
    for x in get(key,cache)['data']:
        traits[x['name']] = [list(map(int,x['level'])),folder+'/'+x['alias']]
for x in source['data']:
    if int(x['price']):
        names = [t for t in (x['races']+','+x['jobs']).split(',') if t]
        if not set(names)<=traits.keys(): raise ValueError(names)
        heroes[x['displayName']] = [int(x['price']),names,int(x['attackRange']),x['name'],x['chessRole']]
for x in get('equip','equip.tmp')['data']:
    name=x['name']
    group={'1':'散件','2':'成装','3':'光明','6':'神器'}.get(x['type'])
    if name.endswith('纹章'): group='纹章'
    if name in ('兰顿之兆','基克的先驱','兹若特传送门','能量圣杯'):group='辅助'
    if group and '宝箱' not in name:
        items[name]=[group,x['imagePath'].split('/')[-1]]
# S19 ensemble groups, compiled from https://jcc.np5.top/tools/s19-odds?topic=ensemble
ensembles=[["塔里克","卡蜜尔","伊泽瑞尔","赛娜","提伯斯","蒙多医生"],["纳尔","卡蜜尔","内瑟斯","悠米","希瓦娜"],["凯南","瑟提","卡尔萨斯","巴德","伊芙琳","崔斯特"],["莉莉娅","卡尔萨斯","卡蜜尔","布隆","阿萝拉"],["塔里克","凯隐","烈娜塔·戈拉斯克","巴德","希瓦娜"],["纳尔","凯南","古拉加斯","阿木木","阿萝拉"],["凯隐","韦鲁斯","卡尔萨斯","俄洛伊","提伯斯","格雷福斯"],["伊莉丝","凯隐","卡尔萨斯","玛尔扎哈","烬"],["瑟提","芸阿娜","奇亚娜","布隆","霞"],["凯南","纳尔","伊泽瑞尔","烈娜塔·戈拉斯克","伊芙琳","洛克"],["凯隐","芸阿娜","内瑟斯","赛娜","伊芙琳","努努和威朗普"],["纳尔","芸阿娜","古拉加斯","奇亚娜","辛德拉","弗拉基米尔"],["韦鲁斯","佐伊","内瑟斯","巴德","德莱文"],["伊莉丝","纳尔","古拉加斯","奇亚娜","伊泽瑞尔","金克丝"],["卡特琳娜","拉克丝","雷克顿","奎桑提","伊芙琳","芮尔"],["莉莉娅","俄洛伊","烈娜塔·戈拉斯克","贝蕾亚","梅尔"],["卡特琳娜","佐伊","古拉加斯","玛尔扎哈","盖伦"],["莉莉娅","瑟提","烈娜塔·戈拉斯克","德莱文","金克丝","蔚"],["莉莉娅","伊泽瑞尔","雷克顿","玛尔扎哈","金克丝","泽丽"],["卡特琳娜","芸阿娜","雷克顿","德莱文","阿狸"],["卡特琳娜","塔里克","卡尔萨斯","加里奥","霞"],["瑟提","佐伊","烈娜塔·戈拉斯克","赛娜","提伯斯","芮尔"],["芸阿娜","佐伊","俄洛伊","奎桑提","烬"],["韦鲁斯","拉克丝","雷克顿","布隆","盖伦"],["瑟提","古拉加斯","卡尔萨斯","贝蕾亚","悠米"],["莉莉娅","拉克丝","奇亚娜","巴德","约里克"],["伊莉丝","古拉加斯","烈娜塔·戈拉斯克","德莱文","格雷福斯"],["纳尔","塔里克","俄洛伊","玛尔扎哈","阿狸"],["卡特琳娜","韦鲁斯","俄洛伊","赛娜","提伯斯","崔斯特"],["伊莉丝","佐伊","内瑟斯","布隆","永恩"],["塔里克","韦鲁斯","奇亚娜","贝蕾亚","薇恩","厄运小姐"],["莉莉娅","芸阿娜","伊泽瑞尔","加里奥","盖伦"],["纳尔","古拉加斯","雷克顿","奎桑提","梅尔"],["凯南","卡尔萨斯","雷克顿","德莱文","永恩"],["瑟提","韦鲁斯","内瑟斯","玛尔扎哈","阿萝拉"],["凯南","佐伊","拉克丝","加里奥","伊芙琳","蒙多医生"],["卡特琳娜","莉莉娅","卡尔萨斯","辛德拉","金克丝","努努和威朗普"],["凯隐","烈娜塔·戈拉斯克","雷克顿","布隆","伊芙琳","蒙多医生"],["佐伊","卡蜜尔","俄洛伊","巴德","霞"],["伊莉丝","卡尔萨斯","奇亚娜","奎桑提","阿狸"]]
if len(heroes)!=94 or len(ensembles)!=40 or not all(set(g)<=heroes.keys() for g in ensembles):
    raise ValueError([set(g)-heroes.keys() for g in ensembles])
bundle = dict(heroes=heroes, traits=traits, items=items, ensembles=ensembles, date=source['time'][:10])
(root/'data.js').write_text('const DATA = '+json.dumps(bundle,ensure_ascii=False,indent=None)+';\n',encoding='utf8')
print(len(heroes),len(traits),len(items))
