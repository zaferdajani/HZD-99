"""THE BUTTON AS A PICTURE OF THE BUTTON (owner, 2026-12-03: "use actual graphics of keyboard key or
controller button with the shape on it, such as the O or X or square or triangle. What you're using is code
drawn shapes instead of actual ones that you can find easily in any open source libraries").

Two CC0 packs, the glyphs the game can show kept and nothing else:
  Kenney "Input Prompts" 1.5A (CC0, www.kenney.nl; fetched from https://opengameart.org/content/input-prompts):
    every keyboard key a binding can name, the Xbox Series and Nintendo Switch buttons, and the touch tap
  Xelu's "Free Controller & Key Prompts" (CC0, https://thoseawesomeguys.com/prompts/): the PlayStation (PS5)
    buttons, which Kenney's pack does not carry
The originals are archived unchanged in assets/source/ui/prompts/ with each pack's licence; the shipped copy
is each glyph at 64 px in assets/ui/prompts/<id>.png, read by js/glyphs.js (promptGlyph).

    python3 -I tools/prompt-glyphs.py <kenney_input-prompts.zip> <Xelu_Free_Controller&Key_Prompts.zip>
"""
import io, sys, zipfile
from pathlib import Path
from PIL import Image

KEN, XEL = sys.argv[1], sys.argv[2]
SRC, OUT = Path('assets/source/ui/prompts'), Path('assets/ui/prompts')
KB = 'Keyboard & Mouse/Default/'
keys = {('key_' + c): KB + 'keyboard_' + c + '.png' for c in 'abcdefghijklmnopqrstuvwxyz0123456789'}
keys.update({'key_space': KB + 'keyboard_space.png', 'key_enter': KB + 'keyboard_enter.png', 'key_tab': KB + 'keyboard_tab.png',
             'key_escape': KB + 'keyboard_escape.png', 'key_shift': KB + 'keyboard_shift.png', 'key_ctrl': KB + 'keyboard_ctrl.png',
             'key_up': KB + 'keyboard_arrow_up.png', 'key_down': KB + 'keyboard_arrow_down.png',
             'key_left': KB + 'keyboard_arrow_left.png', 'key_right': KB + 'keyboard_arrow_right.png',
             # (2026-12-04) the two arrows she walks on, as one picture, and the keys the menus read
             'key_arrows_h': KB + 'keyboard_arrows_horizontal.png', 'key_arrows_v': KB + 'keyboard_arrows_vertical.png',
             'key_page_up': KB + 'keyboard_page_up.png', 'key_page_down': KB + 'keyboard_page_down.png'})
XB = 'Xbox Series/Default/xbox_'
pads = {  # the standard gamepad's button index -> its picture, per family
    'xb': ['button_color_a', 'button_color_b', 'button_color_x', 'button_color_y', 'lb', 'rb', 'lt', 'rt', 'button_view', 'button_menu', 'stick_l_press', 'stick_r_press'],
    'ps': ['Cross', 'Circle', 'Square', 'Triangle', 'L1', 'R1', 'L2', 'R2', 'Share', 'Options', 'Left_Stick_Click', 'Right_Stick_Click'],
}
for i, n in enumerate(pads['xb']): keys['xb_%d' % i] = XB + n + '.png'
# the d-pad (standard indices 12-15) and the left stick she walks on
for i, n in zip(range(12, 16), ['dpad_up', 'dpad_down', 'dpad_left', 'dpad_right']): keys['xb_%d' % i] = XB + n + '.png'
keys['xb_stick_l'] = XB + 'stick_l_horizontal.png'
keys['touch_tap'] = 'Touch/Default/touch_tap.png'
# (2026-12-04) the phone's own gestures: the stick is a finger dragged, a door is a finger pushed up,
# and the round close buttons are Kenney's cross (Flairs, same pack)
for gid, n in [('touch_swipe_h', 'swipe_horizontal'), ('touch_swipe_up', 'swipe_up'), ('touch_swipe_down', 'swipe_down'),
               ('touch_swipe_left', 'swipe_left'), ('touch_swipe_right', 'swipe_right'), ('touch_swipe_move', 'swipe_move'),
               ('touch_hold', 'tap_hold')]:
    keys[gid] = 'Touch/Default/touch_' + n + '.png'
keys['touch_close'] = 'Flairs/Default/flair_cross.png'
xel = {('ps_%d' % i): 'PS5/PS5_' + n + '.png' for i, n in enumerate(pads['ps'])}
for i, n in zip(range(12, 16), ['Dpad_Up', 'Dpad_Down', 'Dpad_Left', 'Dpad_Right']): xel['ps_%d' % i] = 'PS5/PS5_' + n + '.png'
xel['ps_stick_l'] = 'PS5/PS5_Left_Stick.png'

zk, zx = zipfile.ZipFile(KEN), zipfile.ZipFile(XEL)
(SRC / 'kenney').mkdir(parents=True, exist_ok=True); (SRC / 'xelu').mkdir(parents=True, exist_ok=True); OUT.mkdir(parents=True, exist_ok=True)
(SRC / 'kenney' / 'License.txt').write_bytes(zk.read('License.txt'))
(SRC / 'xelu' / 'Readme.txt').write_bytes(zx.read('Readme.txt'))
missing = []
for (gid, name), z, d in [(kv, zk, 'kenney') for kv in keys.items()] + [(kv, zx, 'xelu') for kv in xel.items()]:
    try: data = z.read(name)
    except KeyError: missing.append(name); continue
    (SRC / d / name.split('/')[-1]).write_bytes(data)
    im = Image.open(io.BytesIO(data)).convert('RGBA')
    if im.size[0] != 64: im = im.resize((64, round(im.size[1] * 64 / im.size[0])), Image.LANCZOS)
    im.save(OUT / (gid + '.png'), optimize=True)
print(len(list(OUT.glob('*.png'))), 'glyphs; missing:', missing)
