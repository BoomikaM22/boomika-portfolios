import Blog from '../sections/Blog'
import Contact from '../sections/Contact'

export default function BlogPage() {
  return (
    <div className="pt-20">
      <Blog limit={0} />
      <Contact />
    </div>
  )
}
