import '../styles/Partners.css'

interface Skill {
    image: string;
    name: string;
}

interface PartnersProps {
    partnersList: Skill[];
}

function Partners(props: PartnersProps) {
    return (
        <div className="partner-list">
            {
                props.partnersList.map((item, index) => {
                    return (<div className="kartu-partner" key={index}>
                        <img src={item.image} alt={`${item.name} logo`} />
                        <p>{item.name}</p>
                    </div>)
                })
            }


        </div>
    )
}

export default Partners