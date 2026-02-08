import '../styles/Contact.css'
import parse from 'html-react-parser'

interface ContactItem {
    content: string;
}

interface ContactProps {
    contactSection: ContactItem[];
}

function Contact(props: ContactProps) {
    return (
        <div id="contact">
            <div className="wrapper">
                <div className="footer">
                    {
                        props.contactSection.map((item: ContactItem) => {
                            return (
                                <div className="footer-section">
                                    {parse(item.content)}
                                </div>
                            )
                        })
                    }


                </div>
            </div>
        </div>
    )
}

export default Contact