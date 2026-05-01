function ContactCard({ contact }) {
  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <h3>{contact.name}</h3>
      <p>{contact.phone}</p>
      <p>{contact.email}</p>
      <p>{contact.company}</p>
    </div>
  );
}

export default ContactCard;