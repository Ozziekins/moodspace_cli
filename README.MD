# mood.space cli

**mood.space cli** is a simple and creative command-line tool for beginner interior designers.
it helps you explore cozy room ideas by generating random combinations of themes, colors, furniture, lighting, and vibes.

---

## features

* generate random mood room ideas (`suggest`)
* create and save your favorite rooms (`create`)
* list all your saved rooms (`list`)
* view a saved room by its id (`view`)
* exit anytime with (`stop`)
* saves all data locally in `rooms.json`

---

## example

```
$ mood.space suggest
mood.space suggestion ✨

name:   cozy corner
palette: beige, white, olive green
lighting: table lamp
furniture: wooden chair + simple desk
accent: plant in a pot
vibe: calm and tidy
```

```
$ mood.space create "calm study corner"
saved new mood: calm study corner (id: 1)
```

```
$ mood.space list
your saved mood rooms
1. calm study corner ~ palette: beige, white, olive green
```

---

## getting started

### install & run (dev)

```bash
npm install
npm run dev  
```

then type any of the following commands:

```
suggest
create "calm corner"
list
view 1
stop
```

### build & link globally

```bash
npm run build
npm link
mood.space help
```

---

## how it works

each time you use `suggest` or `create`, the app randomly picks items from short beginner-friendly lists:

* **themes:** cozy corner, soft minimal, warm modern…
* **palettes:** beige, gray, soft pink…
* **furniture:** wooden chair, comfy sofa, bookshelf…
* **lighting:** table lamp, ceiling light…
* **accents:** candle, plant in a pot, framed photo…
* **vibes:** calm and tidy, bright and happy…

these combinations make it fun and easy to brainstorm interior design ideas.

---

**made with calm energy and typescript ✨**
