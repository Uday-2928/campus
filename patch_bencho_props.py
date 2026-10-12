import os
import re

# Patch RadialMenu
radial_path = 'src/components/bencho/RadialMenu.jsx'
with open(radial_path, 'r', encoding='utf-8') as f:
    radial_code = f.read()

# Replace hardcoded ARC with a prop
radial_code = radial_code.replace(
    'export function RadialMenu({',
    'export function RadialMenu({\n  items = ARC,\n  onSelect,'
)
radial_code = radial_code.replace('const arc = ARC.slice', 'const arc = items.slice')
radial_code = radial_code.replace('setChose(ARC[aim].label);', 'setChose(items[aim].label); if(onSelect) onSelect(items[aim].key);')
radial_code = radial_code.replace('onClick={() => { setChose(o.label); setOpen(false); }}', 'onClick={() => { setChose(o.label); setOpen(false); if(onSelect) onSelect(o.key); }}')

with open(radial_path, 'w', encoding='utf-8') as f:
    f.write(radial_code)


# Patch MagnifyingDock
dock_path = 'src/components/bencho/MagnifyingDock.jsx'
with open(dock_path, 'r', encoding='utf-8') as f:
    dock_code = f.read()

dock_code = dock_code.replace(
    'export function MagnifyingDock({',
    'export function MagnifyingDock({\n  items = DOCK,\n  currentActive,\n  onSelect,'
)
dock_code = dock_code.replace('const [active, setActive] = useState(DOCK[0].key);', 'const [activeState, setActiveState] = useState(items[0]?.key);\n  const active = currentActive || activeState;\n  const setActive = (key) => { setActiveState(key); if(onSelect) onSelect(key); };')
dock_code = dock_code.replace('DOCK.map', 'items.map')
dock_code = dock_code.replace('DOCK[i].key', 'items[i].key')

with open(dock_path, 'w', encoding='utf-8') as f:
    f.write(dock_code)


# Patch CreateMenu
create_path = 'src/components/bencho/CreateMenu.jsx'
with open(create_path, 'r', encoding='utf-8') as f:
    create_code = f.read()

create_code = create_code.replace(
    'export function CreateMenu({ corner = CRT_CORNER } = {}) {',
    'export function CreateMenu({ corner = CRT_CORNER, items = ITEMS, onSelect } = {}) {'
)
create_code = create_code.replace('ITEMS.map', 'items.map')
create_code = create_code.replace(
    'onClick={() => { setOpen(false); }}',
    'onClick={() => { setOpen(false); if(onSelect) onSelect(it.key || it.label); }}'
)

with open(create_path, 'w', encoding='utf-8') as f:
    f.write(create_code)


print("Patched Bencho components for props integration")
