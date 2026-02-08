import '../styles/Tutors.css'

interface Education {
    image: string;
    name: string;
    description: string;
    details: string;
}

interface TutorsProps {
    tutorsList: Education[];
}

function Tutors(props: TutorsProps) {
    return (
        <div className="tutor-list">
            {
                props.tutorsList.map((item, index) => {
                    return (
                        <div className='kartu-tutor' key={index}>
                            <img src={item.image} alt={`${item.name} logo`} />
                            <h3>{item.name}</h3>
                            <p className="education-description">{item.description}</p>
                            <p className="education-details">{item.details}</p>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Tutors