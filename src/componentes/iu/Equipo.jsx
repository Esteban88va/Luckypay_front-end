import { SmartImage } from "./SmartImage";

const teamMembers = [
{
    name: "Juan Martinez",
    role: "Jefe mecanico",
    specialty: "Alineacion de chasis y suspension",
    image:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQpGYuzqLML6wGyZVQXdcCx4e0d-MRWsoYEf3DT8o5KmF2nLY12GidqITP&s=10",
},
{
    name: "Camilo Alvarado",
    role: "Mecanico",
    specialty: "Mantenimiento y reparacioon de rines y frenos",
    image:
    "https://images.pexels.com/photos/19895878/pexels-photo-19895878.jpeg?cs=srgb&dl=pexels-thisisengineering-19895878.jpg&fm=jpg"  },
{
    name: "Veronica Rojas",
    role: "Vendedora",
    specialty: "Atencion al cliente y ventas de repuestos",
    image:
    "https://img.magnific.com/foto-gratis/sonriendo-mecanico-permanente-brazos-cruzados_1170-2380.jpg?semt=ais_hybrid&w=740&q=80"},
];

export default function Equipo() {
return (
    <section
    id="equipo"
    className="py-20 bg-gradient-to-br from-emerald-50 to-green-50"
    >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">
            Nuestro Equipo de Expertos
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Profesionales dedicados al mantenimiento y cuidado de tu bicicleta
        </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
        {teamMembers.map((member, index) => (
            <div
            key={index}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
            <div className="h-80 overflow-hidden">
                <SmartImage
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover"
                />
            </div>
            <div className="p-6 text-center">
                <h3 className="text-xl text-gray-900 mb-1">{member.name}</h3>
                <p className="text-[#21D196] mb-2">{member.role}</p>
                <p className="text-sm text-gray-600">{member.specialty}</p>
            </div>
            </div>
        ))}
        </div>
    </div>
    </section>
);
}
