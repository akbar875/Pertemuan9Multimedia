import { NavLink, Route, Routes } from 'react-router-dom'

const profile = {
  nama: 'Akbar Fitri Andhika',
  jurusan: 'S1 Informatika',
  kampus: 'Universitas Pembangunan Nasional "Veteran" Jakarta',
  singkat:
    'Mahasiswa Fakultas Ilmu Komputer yang memiliki minat pada bidang komputer, pengembangan web, organisasi, dan kegiatan yang mendorong kemampuan komunikasi serta kerja sama.',
  hobby:
    'Saya memiliki beberapa hobi yang berkaitan dengan pengembangan diri, kreativitas, dan keseimbangan aktivitas sehari-hari. Kegiatan tersebut membantu saya menjaga produktivitas sekaligus memperluas cara berpikir.',
  dream:
    'Saya bercita-cita menjadi front-end developer yang mampu membangun produk digital dengan tampilan yang menarik, struktur yang rapi, dan pengalaman pengguna yang mudah dipahami.',
}

const menuItems = [
  { to: '/home', label: 'Home', color: 'bg-skyhard' },
  { to: '/hobby', label: 'Hobby', color: 'bg-leaf' },
  { to: '/dream', label: 'Dream', color: 'bg-hotpink' },
]

function NavButton({ to, label, color }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          'block border-4 border-ink px-5 py-3 text-center font-display text-sm uppercase tracking-normal text-ink shadow-brutalSm transition',
          'hover:-translate-y-1 hover:shadow-brutal active:translate-x-1 active:translate-y-1 active:shadow-none',
          isActive ? 'bg-primary' : color,
        ].join(' ')
      }
    >
      {label}
    </NavLink>
  )
}

function MenuPanel() {
  return (
    <section className="border-4 border-ink bg-white p-6 shadow-brutal lg:p-8">
      <p className="mb-6 font-display text-xl uppercase leading-none">Menu Utama</p>
      <div className="grid gap-5">
        {menuItems.map((item) => (
          <NavButton key={item.to} {...item} />
        ))}
      </div>
    </section>
  )
}

function Header() {
  return (
    <header className="mb-8 flex flex-col gap-4 border-4 border-ink bg-primary p-4 shadow-brutal sm:flex-row sm:items-center sm:justify-between">
      <h1 className="whitespace-nowrap font-display text-2xl uppercase leading-tight sm:text-4xl">
        Akbar Fitri Andhika
      </h1>

      <nav className="grid gap-3 sm:grid-cols-3">
        {menuItems.map((item) => (
          <NavButton key={item.to} {...item} />
        ))}
      </nav>
    </header>
  )
}

function AppShell({ children }) {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <div className="fixed inset-0 -z-0 opacity-40">
        <div className="h-full w-full bg-[radial-gradient(#111_1px,transparent_1px)] [background-size:18px_18px]" />
      </div>

      <section className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-5 py-6 sm:px-8 lg:px-10">
        <Header />

        <div className="grid flex-1 items-start gap-6">
          <MenuPanel />
          {children}
        </div>
      </section>
    </main>
  )
}

function PageCard({ eyebrow, title, children, color = 'bg-white' }) {
  return (
    <article className={`relative border-4 border-ink ${color} p-6 shadow-brutal lg:p-8`}>
      <NavLink
        to="/"
        aria-label="Kembali ke menu utama"
        className="absolute right-6 top-6 grid h-11 w-11 place-items-center border-4 border-ink bg-red-700 font-display text-xl leading-none text-white shadow-brutalSm transition hover:-translate-y-1 hover:shadow-brutal active:translate-x-1 active:translate-y-1 active:shadow-none"
      >
        X
      </NavLink>
      <p className="mb-3 inline-block border-4 border-ink bg-primary px-3 py-1 text-xs font-black uppercase">
        {eyebrow}
      </p>
      <h2 className="mb-5 pr-14 font-display text-4xl uppercase leading-none sm:text-5xl">
        {title}
      </h2>
      <div className="space-y-4 text-lg font-semibold leading-relaxed">{children}</div>
    </article>
  )
}

function Landing() {
  return <AppShell />
}

function Home() {
  return (
    <AppShell>
      <PageCard eyebrow="Home" title="Tentang saya" color="bg-skyhard">
        <p>
          Perkenalkan, nama saya <span className="marker-text">{profile.nama}</span>.
        </p>
        <p>
          Saya merupakan mahasiswa <span className="marker-text">{profile.jurusan}</span> di{' '}
          <span className="marker-text">{profile.kampus}</span>.
        </p>
        <p>{profile.singkat}</p>
        <p>
          Berdasarkan pengalaman dan minat saya, saya terbiasa bekerja secara individu maupun
          dalam tim, bertanggung jawab terhadap tugas, serta terus beradaptasi dengan hal baru.
        </p>
        <p>
          Saya juga memiliki ketertarikan pada teknologi web seperti HTML, CSS, JavaScript,
          React, dan desain antarmuka menggunakan Figma. Minat tersebut menjadi dasar bagi saya
          untuk terus mengembangkan kemampuan di bidang front-end.
        </p>
      </PageCard>
    </AppShell>
  )
}

function Hobby() {
  return (
    <AppShell>
      <PageCard eyebrow="Hobby" title="Yang saya sukai" color="bg-leaf">
        <p>{profile.hobby}</p>
        <ul className="grid gap-3 pt-2 sm:grid-cols-2">
          <li className="brutal-list">Desain UI</li>
          <li className="brutal-list">Mempelajari tech stack baru</li>
          <li className="brutal-list">Bermain game</li>
          <li className="brutal-list">Olahraga</li>
        </ul>
        <p>
          Melalui desain UI dan pembelajaran tech stack baru, saya dapat melatih kreativitas
          serta kemampuan teknis. Sementara itu, bermain game dan olahraga menjadi kegiatan
          penyeimbang agar tetap fokus dan konsisten.
        </p>
      </PageCard>
    </AppShell>
  )
}

function Dream() {
  return (
    <AppShell>
      <PageCard eyebrow="Dream" title="Target ke depan" color="bg-hotpink">
        <p>{profile.dream}</p>
        <p>
          Untuk mencapai tujuan tersebut, saya ingin terus memperdalam kemampuan pada bidang
          front-end, memahami teknologi baru secara konsisten, serta membangun proyek yang
          bermanfaat dan memiliki kualitas teknis yang baik.
        </p>
        <p>
          Saya berharap dapat berkontribusi dalam pembuatan aplikasi yang tidak hanya terlihat
          menarik, tetapi juga mudah digunakan, responsif, dan sesuai dengan kebutuhan pengguna.
        </p>
      </PageCard>
    </AppShell>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/home" element={<Home />} />
      <Route path="/hobby" element={<Hobby />} />
      <Route path="/dream" element={<Dream />} />
    </Routes>
  )
}

export default App
