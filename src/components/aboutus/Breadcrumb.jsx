const Breadcrumb = () => {
    return (
        <div className='abtbread'>
            <nav aria-label="breadcrumb ">
                <div className="container">
                    <ol class="breadcrumb breadcrumb-page-title">
                        <li class="breadcrumb-item active" aria-current="page">About Us</li>
                    </ol>
                    <ol class="breadcrumb">
                        <li class="breadcrumb-item breadcrumb-page-list"><a className='breadcrum-link' href="/">Home</a></li>
                        <li class="breadcrumb-item active breadcrumb-page-list" aria-current="page">About Us</li>
                    </ol>
                </div>
            </nav>
        </div>
    )
}

export default Breadcrumb
