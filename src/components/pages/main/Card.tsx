interface CardProps {
    name: string;
    age: number;
}

export default function Card({
    name, age
} : CardProps){
    return (
        <div>
            <p>Привет, {name}. Вам {age} лет.</p>
        </div>
    )
}