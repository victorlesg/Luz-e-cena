import style from './link.module.css'

const Link = ({ children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
  return (
    <a className={style.link} {...rest}>{children}</a>
  )
}

export default Link;
