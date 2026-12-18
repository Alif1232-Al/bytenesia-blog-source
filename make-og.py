from PIL import Image, ImageDraw, ImageFont
import os

W, H = 1200, 630
img = Image.new('RGB', (W, H), '#FFFFFF')
draw = ImageDraw.Draw(img)

# Background circles
draw.ellipse([-100, -100, 300, 300], fill='#E8FFE8')
draw.ellipse([950, 380, 1350, 780], fill='#E8FFE8')

# Network nodes
nodes = [(920,80),(1000,140),(1100,100),(950,200),(1050,220),(1120,260)]
for i in range(len(nodes)-1):
    draw.line([nodes[i], nodes[i+1]], fill='#39FF14', width=2)
for n in nodes:
    draw.ellipse([n[0]-4, n[1]-4, n[0]+4, n[1]+4], fill='#39FF14')

# Logo circle
draw.ellipse([52, 232, 108, 288], outline='#39FF14', width=2)

try:
    font_big = ImageFont.truetype("arial.ttf", 120)
    font_tag = ImageFont.truetype("arial.ttf", 24)
    font_small = ImageFont.truetype("arial.ttf", 14)
    font_logo = ImageFont.truetype("arialbd.ttf", 28)
except:
    font_big = ImageFont.load_default()
    font_tag = ImageFont.load_default()
    font_small = ImageFont.load_default()
    font_logo = ImageFont.load_default()

# Logo A
draw.text((80, 260), "A", fill='#39FF14', font=font_logo, anchor="mm")

# Title
draw.text((440, 290), "Byte", fill='#39FF14', font=font_big, anchor="mm")
draw.text((770, 290), "Nesia", fill='#111827', font=font_big, anchor="mm")

# Tagline
draw.text((600, 370), "Sumber informasi teknologi yang independen, kritis,", fill='#6B7280', font=font_tag, anchor="mm")
draw.text((600, 400), "dan berpihak pada kepentingan pengguna.", fill='#6B7280', font=font_tag, anchor="mm")

# Bottom bar
draw.rectangle([0, 590, W, H], fill='#0D1117')
draw.text((600, 612), "afrizalab.my.id", fill='#6B7280', font=font_small, anchor="mm")

out = 'C:/Users/alifa/Downloads/blog/public/og-default.png'
img.save(out, 'PNG')
print(f"OK: {os.path.getsize(out)} bytes")
