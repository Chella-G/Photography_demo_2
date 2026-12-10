import { STUDIO } from '../data/studioData';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  const url = `https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${STUDIO.name}, I'm on your website and want to check wedding dates.`
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label="Chat on WhatsApp"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.141-.203-1.219-1.625-1.219-3.094 0-1.469.766-2.188 1.047-2.484.266-.297.594-.375.797-.375.203 0 .391.016.563.016.188 0 .422-.063.656.5.25.594.844 2.063.922 2.219.078.156.125.344.016.547-.094.203-.141.328-.297.5-.141.172-.313.391-.438.516-.141.156-.297.313-.125.609.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.453.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.281.094 1.766.828 2.063.984.297.156.5.234.578.359.078.125.078.734-.172 1.438z" />
      </svg>
      <span className="whatsapp-fab__label">WhatsApp</span>
    </a>
  );
}
