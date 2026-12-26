import { data } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="bg-pine-dark text-mint-light">
      <p className="container-page py-6">
        © {new Date().getFullYear()} {data.name}
      </p>
    </footer>
  )
}
