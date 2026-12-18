function Footer({ pageName }) {
    return (
        <footer>
            <p>All Rights Reserved</p>
            {pageName && <p className="pageName">{pageName}</p>}
        </footer>
    )
}

export default Footer;
