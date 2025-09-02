interface FooterProps {
    dateTime?: Date; // Optional dateTime prop
}

export default function Footer({ dateTime }: FooterProps) {
    return (
        <footer className="bg-gray-800 text-white p-4 text-center">
            <p>&copy; 2025 DarulArkem. All rights reserved.{dateTime && ` - Updated: ${dateTime.toLocaleString()}`}</p>
        </footer>
    );
}