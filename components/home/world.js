import * as T from "three"

/**
 * One cube of 64 blocks, in page coordinates. It takes a new shape for each part of the page:
 * the places come from the rectangles of the page's own elements, handed to `layout`.
 */
export function makeCube(o) {
  const { packages, projects, builds: BL, samples: KD, logoPaths } = o,
    INK = "#0b0b0b",
    EM = "#00a372",
    HF = o.fonts.head,
    TF = o.fonts.text,
    calm = () => o.calm()
  let dead = false
  const gl = new T.WebGLRenderer({
    canvas: o.canvas,
    antialias: true,
    alpha: true,
  })
  gl.setClearColor(0, 0)
  const scene = new T.Scene(),
    cam = new T.OrthographicCamera(0, 1, 0, -1, 1, 9000)
  cam.position.z = 4500
  const V = (x, y, z) => new T.Vector3(x, y, z),
    Y = V(0, 1, 0),
    Q = (x, y) =>
      new T.Quaternion()
        .setFromAxisAngle(V(1, 0, 0), (x * Math.PI) / 180)
        .multiply(new T.Quaternion().setFromAxisAngle(Y, (y * Math.PI) / 180))
  const ISO = Q(35.264, -45),
    FRONT = Q(9, -13),
    WORD = Q(17, -12),
    LET = Q(35.264, 0)
  const cv = (w, h = w) => {
      const c = document.createElement("canvas")
      c.width = w
      c.height = h
      return c
    },
    tex = (c) => {
      const t = new T.CanvasTexture(c)
      t.colorSpace = T.NoColorSpace
      t.anisotropy = 8
      return t
    }
  const img = async (n) => {
      try {
        return await createImageBitmap(await (await fetch(n)).blob())
      } catch {
        const i = new Image()
        i.src = n
        await i.decode()
        return i
      }
    },
    pics = {}
  const load = (L) =>
    Promise.all(
      L.filter((n) => n && !pics[n]).map(async (n) => {
        try {
          pics[n] = await img(n)
        } catch {
          /* a missing picture leaves its place plain */
        }
      })
    )
  const cover = (g, p, x, y, w, h, top) => {
    if (!p) return
    const s = Math.max(w / p.width, h / p.height),
      a = w / s,
      b = h / s
    g.drawImage(
      p,
      (p.width - a) / 2,
      top ? 0 : (p.height - b) / 2,
      a,
      b,
      x,
      y,
      w,
      h
    )
  }
  const fit = (g, t, f, max, w, wt = "") => {
    let s = max
    do {
      g.font = `${wt} ${s}px ${f}`
      s -= 4
    } while (g.measureText(t).width > w && s > 16)
    return s + 4
  }
  const pill = (g, t, x, y, bg, fg, s = 44) => {
    g.font = `700 ${s}px ${TF}`
    const w = g.measureText(t).width + s * 1.5,
      h = s * 2.1
    g.fillStyle = bg
    g.beginPath()
    g.roundRect(x, y, w, h, s * 0.45)
    g.fill()
    g.fillStyle = fg
    g.textBaseline = "middle"
    g.fillText(t, x + s * 0.75, y + h / 2 + 2)
    g.textBaseline = "alphabetic"
  }
  const lines = (g, t, w) => {
    const o = []
    let l = ""
    for (const x of t.split(" ")) {
      if (l && g.measureText(l + " " + x).width > w) {
        o.push(l)
        l = x
      } else l = l ? l + " " + x : x
    }
    o.push(l)
    return o
  }

  /* faces of the cube: the visitor's website, shop and app */
  const faces = [0, 1, 2].map(() => {
    const c = cv(1024)
    return { g: c.getContext("2d"), t: tex(c) }
  })
  const plain = (bg, fg, turn) => {
    const c = cv(512),
      g = c.getContext("2d")
    g.fillStyle = INK
    g.fillRect(0, 0, 512, 512)
    g.fillStyle = bg
    g.fillRect(24, 24, 464, 464)
    g.fillStyle = fg
    if (turn) {
      g.translate(256, 256)
      g.rotate(-Math.PI / 4)
      g.translate(-256, -256)
    }
    g.translate(-36, 30)
    logoPaths.forEach((p) => g.fill(new Path2D(p), "evenodd"))
    return tex(c)
  }
  let job = 0
  async function dress(biz, kind) {
    const n = biz.trim(),
      k = KD[kind],
      E = 40,
      S = 1024 - 2 * E,
      mine = ++job
    if (n) {
      await Promise.all([
        load(k.photos),
        document.fonts.load(`40px ${k.font}`, n).catch(() => {}),
      ])
      if (mine !== job || dead) return
    }
    faces.forEach((f, i) => {
      const g = f.g
      g.setTransform(1, 0, 0, 1, 0, 0)
      g.fillStyle = INK
      g.fillRect(0, 0, 1024, 1024)
      g.save()
      if (!n) {
        const w = ["Websites", "Shops", "Apps"][i]
        g.fillStyle = [INK, "#fff", EM][i]
        g.fillRect(E, E, S, S)
        g.fillStyle = ["#fff", INK, INK][i]
        if (i === 2) {
          g.translate(512, 512)
          g.rotate(-Math.PI / 4)
          g.textAlign = "center"
          g.font = `600 270px ${HF}`
          g.fillText(w, 0, 80)
        } else {
          fit(g, w, HF, 290, S - 90, "600")
          g.fillText(w, E + 40, 900)
        }
      } else {
        const f1 = k.font,
          p1 = pics[k.photos[0]],
          p2 = pics[k.photos[1]],
          W = k.shop
        if (i === 0) {
          cover(g, p1, E, E, S, S)
          const q = g.createLinearGradient(0, 300, 0, 980)
          q.addColorStop(0, "#0000")
          q.addColorStop(0.6, "#000c")
          g.fillStyle = q
          g.fillRect(E, E, S, S)
          g.fillStyle = "#fff"
          g.font = `600 40px ${TF}`
          g.fillText("Menu", 850, 125)
          g.fillText(k.line, E + 44, 800)
          fit(g, n, f1, 210, S - 88)
          g.fillText(n, E + 44, 735)
          pill(g, k.button, E + 44, 846, k.color, k.ink)
        }
        if (i === 1) {
          g.fillStyle = "#fff"
          g.fillRect(E, E, S, S)
          g.fillStyle = INK
          fit(g, n, f1, 104, S - 330)
          g.fillText(n, E + 40, 190)
          g.font = `600 42px ${TF}`
          g.textAlign = "right"
          g.fillText(W[0], 1024 - E - 40, 186)
          g.textAlign = "left"
          ;[p2, p1].forEach((p, j) => {
            const x = E + 40 + j * 436
            cover(g, p, x, 250, 428, 520)
            pill(g, W[1], x, 810, k.color, k.ink, 46)
          })
        }
        if (i === 2) {
          g.fillStyle = EM
          g.fillRect(E, E, S, S)
          g.translate(512, 512)
          g.rotate(-Math.PI / 4)
          g.fillStyle = INK
          g.beginPath()
          g.roundRect(-262, -500, 524, 1000, 64)
          g.fill()
          g.beginPath()
          g.roundRect(-242, -480, 484, 960, 48)
          g.clip()
          g.fillStyle = "#fff"
          g.fillRect(-242, -480, 484, 960)
          cover(g, p1, -242, -480, 484, 540)
          g.fillStyle = INK
          fit(g, n, f1, 96, 420)
          g.fillText(n, -208, 160)
          g.font = `600 40px ${TF}`
          lines(g, k.alert, 400)
            .slice(0, 2)
            .forEach((l, j) => g.fillText(l, -208, 226 + j * 50))
          pill(g, k.alertButton, -208, 330, k.color, k.ink, 42)
        }
      }
      g.restore()
      f.t.needsUpdate = true
    })
    wake()
  }

  /* the blocks: one drawing call; every face knows which part of a picture it carries */
  const N = 64,
    geo = new T.BoxGeometry(1, 1, 1),
    cell = new Float32Array(N * 3),
    wc = new Float32Array(N * 2),
    look = new Float32Array(N * 3),
    lookA = new T.InstancedBufferAttribute(look, 3).setUsage(T.DynamicDrawUsage)
  const CELLS = []
  for (let i = 0; i < N; i++) CELLS.push([i % 4, (i >> 2) % 4, i >> 4])
  CELLS.sort(
    (a, b) =>
      Math.max(...b.map((v) => Math.abs(v - 1.5))) -
      Math.max(...a.map((v) => Math.abs(v - 1.5)))
  )
  CELLS.forEach((c, i) => {
    cell.set(c, i * 3)
    wc.set([i % 10, Math.floor(i / 10)], i * 2)
  })
  geo.setAttribute("cell", new T.InstancedBufferAttribute(cell, 3))
  geo.setAttribute("wc", new T.InstancedBufferAttribute(wc, 2))
  geo.setAttribute("look", lookA)
  const blank = tex(cv(4)),
    U = {
      f0: { value: faces[0].t },
      f1: { value: faces[1].t },
      f2: { value: faces[2].t },
      l0: { value: plain(INK, "#fff") },
      l1: { value: plain("#fff", INK) },
      l2: { value: plain(EM, INK, true) },
      wa: { value: blank },
      wb: { value: blank },
      flip: { value: 0 },
    }
  const mat = new T.ShaderMaterial({
    uniforms: U,
    vertexShader: `attribute vec3 cell;attribute vec2 wc;attribute vec3 look;varying vec2 u;varying vec3 n,c,k;varying vec2 w;void main(){u=uv;n=normal;c=cell;k=look;w=wc;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform sampler2D f0,f1,f2,l0,l1,l2,wa,wb;uniform float flip;varying vec2 u;varying vec3 n,c,k;varying vec2 w;
void main(){vec3 ink=vec3(.043),em=vec3(0.,.639,.447);float e=min(min(u.x,1.-u.x),min(u.y,1.-u.y)),aa=fwidth(e);vec3 fill=n.y>.5?em:abs(n.x)>.5?vec3(1.):ink;vec3 p=mix(ink,fill,smoothstep(.05-aa,.05+aa,e));
vec2 q;vec3 a=p,l=p;
if(n.z>.5&&c.z>2.5){q=(vec2(c.x,c.y)+u)/4.;a=texture2D(f0,q).rgb;l=texture2D(l0,q).rgb;}
else if(n.x>.5&&c.x>2.5){q=(vec2(3.-c.z,c.y)+u)/4.;a=texture2D(f1,q).rgb;l=texture2D(l1,q).rgb;}
else if(n.y>.5&&c.y>2.5){q=(vec2(c.x,3.-c.z)+u)/4.;a=texture2D(f2,q).rgb;l=texture2D(l2,q).rgb;}
else if(n.z<-.5&&c.z<.5){q=(vec2(3.-c.x,c.y)+u)/4.;a=l=texture2D(l1,q).rgb;}
else if(n.x<-.5&&c.x<.5){q=(vec2(c.z,c.y)+u)/4.;a=l=texture2D(l0,q).rgb;}
vec3 s=p;vec2 r=(vec2(w.x,5.-w.y)+u)/vec2(10.,6.);float g=1.-smoothstep(0.,aa*1.4,e);
if(n.z>.5)s=mix(texture2D(wa,r).rgb,ink,g*.3);else if(n.x>.5&&flip>.5)s=mix(texture2D(wb,r).rgb,ink,g*.3);
gl_FragColor=vec4(p*(1.-k.x-k.y-k.z)+a*k.x+l*k.y+s*k.z,1.);}`,
  })
  const mesh = new T.InstancedMesh(geo, mat, N)
  mesh.frustumCulled = false
  scene.add(mesh)

  /* where every block belongs, for each part of the page */
  const R = {},
    sh = {},
    shadeM = new T.MeshBasicMaterial({ color: "#e3e9e6", transparent: true })
  const B = []
  packages.forEach((k) => {
    const b = BL[k.id],
      own = [...b.cells, ...(b.floating || [])],
      all = [...own, ...(b.missing || [])],
      mx = Math.max(...all.map((c) => c[0])) + 1,
      my = Math.max(...all.map((c) => c[1])) + 1,
      h = Math.max(...all.map((c) => c[2])) + 1
    own.forEach((c) =>
      B.push({
        id: k.id,
        p: V(c[0] + 0.5 - mx / 2, c[2] + 0.5, c[1] + 0.5 - my / 2),
      })
    )
    const g = new T.Group()
    g.quaternion.copy(ISO)
    const m = new T.Mesh(new T.PlaneGeometry(mx + h * 0.45, my), shadeM)
    m.rotation.x = -Math.PI / 2
    m.position.set(-h * 0.225, 0.005, 0)
    g.add(m)
    ;(b.missing || [])
      .filter((c) => !b.cells.some((q) => q.join() === c.join()))
      .forEach((c) => {
        const e = new T.LineSegments(
          new T.EdgesGeometry(new T.BoxGeometry(1, 1, 1)),
          new T.LineDashedMaterial({ color: INK, dashSize: 0.13, gapSize: 0.1 })
        )
        e.computeLineDistances()
        e.position.set(c[0] + 0.5 - mx / 2, c[2] + 0.5, c[1] + 0.5 - my / 2)
        g.add(e)
      })
    scene.add(g)
    sh[k.id] = { g, mx, my, h, k: 0 }
  })
  const PX = {
      H: ["101", "101", "111", "101", "101"],
      E: ["111", "100", "111", "100", "111"],
      L: ["100", "100", "100", "100", "111"],
      O: ["111", "101", "101", "101", "111"],
    },
    HI = []
  ;[..."HELLO"].forEach((c, i) =>
    PX[c].forEach((r, y) =>
      [...r].forEach((v, x) => v === "1" && HI.push([i * 4 + x - 9, 2 - y]))
    )
  )
  let ang = 0,
    angT = 0,
    av = 0,
    held = false,
    S = [],
    hop = 0
  const vv = V(),
    qy = new T.Quaternion()
  const cube = (r, a, L) => (i, t) => {
    const c = CELLS[i],
      s = Math.min(r.w / 6.2, r.h / 6.7)
    qy.setFromAxisAngle(Y, (a() * Math.PI) / 180)
    t.q.copy(ISO).multiply(qy)
    vv.set(
      (c[0] - 1.5) * s,
      (c[1] - 1.5) * s,
      (c[2] - 1.5) * s
    ).applyQuaternion(t.q)
    t.p.set(
      r.x + r.w / 2 + vv.x,
      -(r.y + r.h / 2) + vv.y + (L ? 0 : Math.sin(hop * Math.PI) * s * 0.9),
      vv.z
    )
    t.s = s
    t.l = L ? 1 : 0
  }
  const shapes = {
    home: (i, t) => cube(R.cube, () => ang, 0)(i, t),
    about: (i, t) => cube(R.logo, () => 0, 1)(i, t),
    prices: (i, t) => {
      const b = B[i]
      t.l = -1
      t.q.copy(ISO)
      if (!b) {
        const r = R["b-app"]
        t.p.set(r.x + r.w / 2, -(r.y + r.h / 2), -200)
        t.s = 0
        return
      }
      const g = sh[b.id].g
      vv.copy(b.p)
        .multiplyScalar(g.scale.x)
        .applyQuaternion(ISO)
        .add(g.position)
      t.p.copy(vv)
      t.s = g.scale.x
    },
    work: (i, t) => {
      const r = R.wall,
        s = Math.min(r.w / 10.5, r.h / 6.9)
      t.q.copy(FRONT)
      t.l = 2
      const x = i % 10,
        y = Math.floor(i / 10)
      vv.set((x - 4.5) * s, (2.5 - Math.min(y, 5)) * s, 0).applyQuaternion(
        FRONT
      )
      t.p.set(r.x + r.w / 2 + vv.x, -(r.y + r.h / 2) + vv.y, vv.z)
      t.s = i < 60 ? s : 0
      if (fl >= 0 && i < 60) {
        const e = E2(Math.max(0, Math.min(1, (fl - (x + y) * 0.032) / 0.46)))
        qy.setFromAxisAngle(Y, (-Math.PI / 2) * e)
        t.q.multiply(qy)
      }
    },
    start: (i, t) => {
      const r = R.hello,
        s = Math.min(r.w / 20.2, r.h / 7),
        c = HI[i]
      t.l = -1
      t.q.copy(WORD)
      vv.set((c ? c[0] : 0) * s, (c ? c[1] : 0) * s, 0).applyQuaternion(WORD)
      t.p.set(r.x + r.w / 2 + vv.x, -(r.y + r.h / 2) + vv.y, vv.z)
      t.s = c ? s : 0
    },
  }
  const E2 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
  const bl = CELLS.map(() => ({
    p: V(),
    q: new T.Quaternion(),
    s: 1,
    l: [1, 0, 0],
    p0: V(),
    q0: new T.Quaternion(),
    s0: 1,
    l0: [1, 0, 0],
    t: 1,
    d: 0,
  }))

  /* the wall turns block by block to the next project */
  const shots = {}
  let fl = -1,
    shown = null,
    want = null,
    wallReady = false
  const shot = (p) =>
    (shots[p.slug] ||= (() => {
      const c = cv(1280, 768),
        g = c.getContext("2d")
      g.fillStyle = p.color
      g.fillRect(0, 0, 1280, 768)
      cover(g, pics[p.screen], 0, 0, 1280, 768, true)
      return tex(c)
    })())
  function show(slug, quick) {
    want = slug
    const p = projects.find((p) => p.slug === slug)
    if (quick || calm() || !shown || now !== "work") {
      if (wallReady) {
        U.wa.value = shot(p)
        shown = slug
        fl = -1
        U.flip.value = 0
      }
      wake()
      return
    }
    if (fl < 0 && shown !== want) {
      U.wb.value = shot(p)
      next = slug
      fl = 0
      U.flip.value = 1
    }
    wake()
  }
  let next = null

  /* letter blocks spell the visitor's name */
  const lb = new T.BoxGeometry(1, 1, 1),
    flat = (c) => {
      const m = new T.MeshBasicMaterial({ map: tex(c) })
      return m
    },
    edge = (f) => {
      const c = cv(128),
        g = c.getContext("2d")
      g.fillStyle = INK
      g.fillRect(0, 0, 128, 128)
      g.fillStyle = f
      g.fillRect(7, 7, 114, 114)
      return flat(c)
    },
    mW = edge("#fff"),
    mG = edge(EM),
    mK = new T.MeshBasicMaterial({ color: INK })
  /* textures above are plain sRGB numbers, so the renderer must not convert them */
  gl.outputColorSpace = T.LinearSRGBColorSpace
  mK.color.setRGB(0.043, 0.043, 0.043, T.LinearSRGBColorSpace)
  shadeM.color.setRGB(0.89, 0.914, 0.902, T.LinearSRGBColorSpace)
  const glyph = {},
    lm = (ch) =>
      (glyph[ch] ||= (() => {
        const c = cv(256),
          g = c.getContext("2d")
        g.fillStyle = INK
        g.fillRect(0, 0, 256, 256)
        g.fillStyle = "#fff"
        g.textAlign = "center"
        g.font = `600 ${/[MWmw@]/.test(ch) ? 190 : 236}px ${HF}`
        g.fillText(ch, 128, 196)
        g.strokeStyle = "#ffffff30"
        g.lineWidth = 3
        g.strokeRect(1, 1, 254, 254)
        return [mW, mW, mG, mG, flat(c), mK]
      })())
  const typed = new T.Group()
  typed.quaternion.copy(LET)
  scene.add(typed)
  let L = [],
    none = true,
    typing = false
  const gone = [],
    caret = new T.Mesh(lb, [mG, mG, mG, mG, mG, mG])
  typed.add(caret)
  const rows = (t) => {
    const w = t.split(/\s+/).filter(Boolean),
      M = Math.max(1, ...w.map((x) => [...x].length)),
      s = Math.min(1.05, (R.name?.w > 330 ? 7.6 : 7) / M, 2.1 / w.length)
    return w.flatMap((x, r) =>
      [...x].map((ch, i, A) => ({
        ch,
        x: (i - (A.length - 1) / 2) * s * 1.03,
        y: (w.length - 1 - r) * s * 1.03 + s / 2,
        s,
      }))
    )
  }
  function spell(t, quick) {
    const n = t.trim(),
      was = none
    none = !n
    const A = rows(n || "Your name")
    let keep = 0
    if (was === none)
      while (keep < A.length && keep < L.length && A[keep].ch === L[keep].ch)
        keep++
    gone.push(...L.slice(keep))
    const live = L.slice(0, keep)
    A.forEach((r, i) => {
      let l = live[i]
      if (!l) {
        const m = new T.Mesh(lb, lm(r.ch)),
          q = quick || calm()
        l = {
          m,
          ch: r.ch,
          v: 0,
          sx: r.s,
          x: r.x,
          y: q ? r.y : r.y + 5 + (i - keep) * 0.7,
          rz: q ? 0 : (Math.random() - 0.5) * 1.2,
        }
        typed.add(m)
        live[i] = l
      }
      l.t = r
    })
    L = live
    const z = A[A.length - 1]
    caret.userData.t = { x: z.x + z.s * 0.8, y: z.s / 2, s: z.s }
    wake()
  }

  /* turning the cube by hand: speed kept on release, lands on a side (after Kokonut UI card-flip) */
  const spin = () => {
      if (calm()) return
      angT += 360
      hop = 1
      wake()
    },
    grab = () => {
      held = true
      S = []
      av = 0
    },
    drag = (dx, t) => {
      ang += dx * 0.5
      angT = ang
      S.push([ang, t])
      S = S.filter((s) => t - s[1] < 80)
      wake()
    },
    drop = () => {
      held = false
      const a = S[0],
        b = S[S.length - 1]
      av =
        S.length > 1 && b[1] > a[1] ? ((b[0] - a[0]) / (b[1] - a[1])) * 1000 : 0
      angT = Math.round((ang + av * 0.18) / 90) * 90
      if (calm()) {
        ang = angT
        av = 0
      }
      wake()
    }

  let now = "home",
    Wd = 1,
    Hc = 1,
    top = 0,
    docH = 1,
    id = 0,
    t0 = 0,
    ready = false
  const tg = { p: V(), q: new T.Quaternion(), s: 1, l: 0 },
    M4 = new T.Matrix4(),
    sv = V()
  function layout(r, w, h, doc) {
    Object.assign(R, r)
    const s = Math.min(
      ...Object.keys(sh).map((k) =>
        Math.min(
          R["b-" + k].w / ((sh[k].mx + sh[k].my) * 0.72),
          R["b-" + k].h / ((sh[k].mx + sh[k].my) * 0.41 + sh[k].h * 0.83)
        )
      )
    )
    for (const k in sh) {
      const b = R["b-" + k],
        q = sh[k],
        half = (q.mx + q.my) * 0.3536 * s
      q.g.scale.setScalar(s)
      q.g.position.set(
        R.left ? b.x + half : b.x + b.w / 2,
        -(b.y + b.h - (q.mx + q.my) * 0.2041 * s),
        0
      )
    }
    const u = Math.min(R.name.w / 8.2, R.name.h / 3.1)
    typed.scale.setScalar(u)
    typed.position.set(
      R.name.x + R.name.w / 2,
      -(R.name.y + R.name.h - u * 0.45),
      900
    )
    const hc = Math.min(doc, Math.round(h * 1.3))
    if (w !== Wd || hc !== Hc) {
      Wd = w
      Hc = hc
      gl.setPixelRatio(Math.min(devicePixelRatio, 2))
      gl.setSize(w, Hc, true)
      cam.right = w
      cam.bottom = -Hc
      cam.updateProjectionMatrix()
    }
    docH = doc
    ready = true
    wake()
  }
  function shape(k) {
    if (k !== "home") fetchWall()
    if (k === now) return
    now = k
    if (k !== "work" && fl >= 0) {
      U.wa.value = U.wb.value
      shown = next
      fl = -1
      U.flip.value = 0
    }
    if (k === "work" && want && shown !== want) show(want, true)
    bl.forEach((b, i) => {
      b.p0.copy(b.p)
      b.q0.copy(b.q)
      b.s0 = b.s
      b.l0 = [...b.l]
      b.t = calm() ? 1 : 0
      b.d = calm() ? 0 : Math.random() * 0.16 + (i % 16) * 0.012
    })
    wake()
  }
  function tick(n) {
    id = 0
    if (!ready) return
    const dt = Math.min(0.034, t0 ? (n - t0) / 1000 : 0.016)
    t0 = n
    let busy = typing
    if (!held) {
      av += (-120 * (ang - angT) - 17 * av) * dt
      ang += av * dt
      if (Math.abs(ang - angT) > 0.05 || Math.abs(av) > 0.5) busy = true
      else {
        ang = angT
        av = 0
      }
    }
    hop = Math.max(0, hop - dt * 1.35)
    if (hop) busy = true
    if (fl >= 0) {
      fl += dt
      busy = true
      if (fl > 0.96) {
        U.wa.value = U.wb.value
        shown = next
        fl = -1
        U.flip.value = 0
        if (want !== shown) show(want)
      }
    }
    bl.forEach((b, i) => {
      shapes[now](i, tg)
      if (b.t < 1) {
        if (b.d > 0) b.d -= dt
        else b.t = Math.min(1, b.t + dt / 0.85)
        busy = true
      }
      const e = E2(b.t),
        a = Math.sin(Math.PI * e)
      b.p.lerpVectors(b.p0, tg.p, e)
      b.p.z += a * (300 + i * 12)
      b.p.y += a * (20 + (i % 7) * 9)
      b.q.copy(b.q0).slerp(tg.q, e)
      b.s = b.s0 + (tg.s - b.s0) * e
      for (let j = 0; j < 3; j++)
        b.l[j] =
          b.l0[j] * (1 - Math.min(1, e * 2.5)) +
          (tg.l === j ? 1 : 0) * Math.max(0, e * 2.5 - 1.5)
      if (b.t >= 1) for (let j = 0; j < 3; j++) b.l[j] = tg.l === j ? 1 : 0
      look.set(b.l, i * 3)
      mesh.setMatrixAt(
        i,
        M4.compose(b.p, b.q, sv.setScalar(Math.max(0.0001, b.s)))
      )
    })
    mesh.instanceMatrix.needsUpdate = true
    lookA.needsUpdate = true
    const inP = now === "prices" && bl.every((b) => b.t > 0.86) ? 1 : 0
    for (const k in sh) {
      const q = sh[k]
      q.k += (inP - q.k) * (calm() ? 1 : Math.min(1, dt * 10))
      if (Math.abs(inP - q.k) > 0.02) busy = true
      else q.k = inP
      q.g.visible = q.k > 0.02
      q.g.children.forEach((c) => {
        c.material.transparent = true
        c.material.opacity = q.k
      })
    }
    for (const l of L) {
      const t = l.t,
        k = Math.min(1, dt * 13)
      l.x += (t.x - l.x) * k
      l.sx += (t.s - l.sx) * k
      l.v -= 46 * dt
      l.y += l.v * dt
      if (l.y <= t.y) {
        l.y = t.y
        l.v = l.v < -3 ? -l.v * 0.32 : 0
        l.rz *= 0.3
      } else busy = true
      if (Math.abs(t.x - l.x) > 0.003 || l.v) busy = true
      l.m.position.set(l.x, l.y, 0)
      l.m.rotation.z = l.rz * Math.min(1, (l.y - t.y) / 2)
      l.m.scale.setScalar(l.sx * 0.985)
    }
    for (let i = gone.length; i--;) {
      const l = gone[i]
      l.sx *= calm() ? 0 : 0.78
      l.m.scale.setScalar(Math.max(0.001, l.sx))
      if (l.sx < 0.03) {
        typed.remove(l.m)
        gone.splice(i, 1)
      }
      busy = true
    }
    const c = caret.userData.t
    if (c) {
      caret.position.set(c.x, c.y, 0)
      caret.scale.set(c.s * 0.2, c.s * 0.95, c.s * 0.2)
      caret.visible = typing ? n % 1000 < 560 : none
    }
    /* the canvas is part of the page and scrolls with it; each frame only moves it back over the screen */
    top = Math.max(
      0,
      Math.min(docH - Hc, Math.round(scrollY - (Hc - innerHeight) / 2))
    )
    cam.position.y = -top
    o.canvas.style.transform = `translateY(${top}px)`
    gl.render(scene, cam)
    Object.assign(o.canvas.dataset, {
      shape: now,
      project: shown || "",
      angle: Math.round(ang),
      still: !busy,
    })
    if (busy) wake()
    else t0 = 0
  }
  const wake = () => {
    if (!id && !dead) id = requestAnimationFrame(tick)
  }
  addEventListener("scroll", wake, { passive: true })
  /* the project screens are fetched when the visitor leaves the first screen */
  let fetching = false
  const fetchWall = () => {
    if (fetching) return
    fetching = true
    load(projects.map((p) => p.screen)).then(() => {
      if (dead) return
      wallReady = true
      projects.forEach((p) => gl.initTexture(shot(p)))
      show(want || projects[0].slug, true)
    })
  }
  const destroy = () => {
    dead = true
    cancelAnimationFrame(id)
    removeEventListener("scroll", wake)
    gl.dispose()
    gl.forceContextLoss()
  }
  return {
    layout,
    shape,
    dress,
    spell,
    spin,
    grab,
    drag,
    drop,
    show,
    destroy,
    typing: (x) => {
      typing = x
      wake()
    },
  }
}
