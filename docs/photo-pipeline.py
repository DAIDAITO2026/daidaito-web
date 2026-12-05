import json, os, sys
from PIL import Image, ImageOps
R='/home/claude/raw'; O='/home/claude/daidaito-web/public/images/photos'
P=[
("hero-reading","ce82c936-Document_from_Abdullahi_Shehu_Sani","Pupils reading textbooks together at their desks in an Academy classroom"),
("academy-building","2875e6dc-IMG_268426.jpg","The DAIDAITO Academy name painted on the school building"),
("academy-entrance","d799d745-IMG_268429.jpg","Front of the DAIDAITO Academy building in Tudun Murtala"),
("assembly","4543eb7f-IMG_268445.jpg","Pupils gathered in front of the Academy building"),
("teacher-lesson","93351035-Document_from_Abdullahi_Shehu_Sani","A teacher hands out workbooks during a lesson"),
("teacher-board","22cb3eb5-Document_from_Abdullahi_Shehu_Sani","A teacher leads a lesson in front of the chalkboard"),
("teacher-female","0d0b6315-Document_from_Abdullahi_Shehu_Sani","A teacher supervises pupils working at their desks"),
("educator-support","34fa5bfd-IMG_268436.jpg","An educator gives one-to-one help to a group of pupils"),
("tablet-learning","a572c30b-IMG_268439.jpg","Pupils gathered around a tablet during a digital learning activity"),
("phonics-books","f221076b-Document_from_Abdullahi_Shehu_Sani","Pupils working with phonics and reading books"),
("girls-desks","b22c4e48-Document_from_Abdullahi_Shehu_Sani","Pupils seated at wooden desks in a classroom"),
("reading-group","9b5f4339-Document_from_Abdullahi_Shehu_Sani","A group of pupils reading with exercise books open"),
("yellow-reader","d0fb8185-Document_from_Abdullahi_Shehu_Sani","A pupil reading a picture book with classmates"),
("class-wide","70616e93-Document_from_Abdullahi_Shehu_Sani","A full classroom with a teacher at the front"),
("boys-row","fb584fed-Document_from_Abdullahi_Shehu_Sani","Pupils seated in rows of desks"),
("class-corner","c49853e8-Document_from_Abdullahi_Shehu_Sani","Pupils working quietly in a classroom"),
("girls-reading","b42e96b3-Document_from_Abdullahi_Shehu_Sani","Pupils reading at their desks"),
("pupils-looking","5104d872-Document_from_Abdullahi_Shehu_Sani","Pupils at their desks looking towards the teacher"),
("teacher-girls","14291e31-IMG_268434.jpg","A teacher with a class of pupils in front of a chalkboard"),
("solar-bag","d5861873-IMG_260666.jpg","A solar-powered school bag donated to the Academy"),
]
man={}
for slug,src,alt in P:
    im=ImageOps.exif_transpose(Image.open(os.path.join(R,src))).convert('RGB')
    w,h=im.size; sizes=[]
    for tw in (480,960,1600):
        if tw>w and tw!=480: continue
        t=im.resize((tw,round(h*tw/w)),Image.LANCZOS) if tw<w else im
        fn=f"{slug}-{t.size[0]}.webp"; t.save(os.path.join(O,fn),quality=64,method=6); sizes.append(t.size[0])
    man[slug]={"alt":alt,"w":w,"h":h,"sizes":sizes,"src":src}
json.dump(man,open('/home/claude/daidaito-web/src/data/photos.json','w'),indent=1)
print(sum(os.path.getsize(os.path.join(O,f)) for f in os.listdir(O))//1024,'KB total')
