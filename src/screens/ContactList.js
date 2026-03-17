import React, { useState } from "react";
import { FaEye, FaEdit, FaTrash, FaPlus } from "react-icons/fa";

function ContactList() {

  const [contacts, setContacts] = useState([
    { id: 1, name: "Taylor Swift", email: "taylor@gmail.com", phone: "9632587566", Address: "chennai" },
    { id: 2, name: "Serena Williams", email: "serena@gmail.com", phone: "9876585211", Address: "chennai" },
    { id: 3, name: "Joe Rogan", email: "rogan@gmail.com", phone: "9874123211", Address: "chennai" }
  ]);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [newContact, setNewContact] = useState({
    name: "",
    email: "",
    phone: "",
    Address: ""
  });
  const [editId, setEditId] = useState(null);
  const [viewContact, setViewContact] = useState(null);
  const viewContactDetails = (contact) => {
    setViewContact(contact);
  };

  const handleChange = (e) => {

    setNewContact({
      ...newContact,
      [e.target.name]: e.target.value
    });
  };



  const addContact = () => {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!emailPattern.test(newContact.email.trim().toLowerCase())) {
      alert("Please enter a valid Gmail address!");
      return;
    }

    const duplicate = contacts.find(
      (contact) =>
        contact.email.toLowerCase().trim() === newContact.email.toLowerCase().trim() ||
        contact.phone.trim() === newContact.phone.trim()
    );

    if (duplicate) {
      alert("Contact already exists");
      return;
    }

    const maxId = contacts.length > 0 ? Math.max(...contacts.map(c => c.id)) : 0;

    setContacts([
      ...contacts,
      {
        id: maxId + 1,
        ...newContact
      }
    ]);

    setShowModal(false);
    setNewContact({ name: "", email: "", phone: "", Address: "" });
  };
  const updateContact = () => {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!emailPattern.test(newContact.email.trim().toLowerCase())) {
      alert("Please enter a valid Gmail address!");
      return;
    }

    const duplicate = contacts.find(
      (contact) =>
        contact.id !== editId &&
        (contact.email.toLowerCase().trim() === newContact.email.toLowerCase().trim() ||
          contact.phone.trim() === newContact.phone.trim())
    );

    if (duplicate) {
      alert("Contact already exists");
      return;
    }

    const updatedContacts = contacts.map((contact) =>
      contact.id === editId ? { ...contact, ...newContact } : contact
    );

    setContacts(updatedContacts);
    setShowModal(false);
    setEditId(null);
  };
  const deleteContact = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this contact?");

    if (confirmDelete) {
      const updatedContacts = contacts.filter((contact) => contact.id !== id);
      setContacts(updatedContacts);
    }
  };
  const editContact = (contact) => {
    setNewContact(contact);
    setEditId(contact.id);
    setShowModal(true);
  };
  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      className="container mt-3"
      style={{
        backgroundColor: "black",
        minHeight: "100vh",
        color: "white",
        paddingTop: "20px"
      }}
    >

      <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#0dd9fd",
            borderRadius: "6px",
            height: "50px",
            width: "800px",
            gap: "10px"
          }}
        >
          <h5 className="m-0">All Contacts</h5>
          <button
            onClick={() => {
              setNewContact({ name: "", email: "", phone: "", Address: "" });
              setEditId(null);
              setShowModal(true);
            }}
            style={{
              backgroundColor: "white",
              color: "#0dd9fd",
              border: "none",
              borderRadius: "50%",
              width: "28px",
              height: "28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "14px",
              cursor: "pointer",
              boxShadow: "0 0 5px rgba(0,0,0,0.2)"
            }}
          >
            <FaPlus />
          </button>
        </div>
      </div>


      <center>
        <input
          type="text"
          placeholder="Search contact"
          className="form-control mb-3"
          style={{ width: "200px", marginTop: "10px" }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </center>


      <div style={{ width: "350px", margin: "auto" }}>
        {filteredContacts.length > 0 ? (
          filteredContacts.map((contact, index) => (
            <div
              key={contact.id}
              style={{
                backgroundColor: "#e6e6e6",
                borderRadius: "8px",
                padding: "10px",
                marginBottom: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                color: "black"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div>{index + 1}</div>
                <div style={{ fontSize: "20px" }}>👤</div>

                <div>
                  <div style={{ fontWeight: "500" }}>{contact.name}</div>
                  <div style={{ fontSize: "12px" }}>{contact.phone}</div>
                </div>
              </div>

              <div style={{ display: "flex", gap: "12px" }}>
                <FaEye onClick={() => viewContactDetails(contact)} style={{ cursor: "pointer" }} />
                <FaTrash onClick={() => deleteContact(contact.id)} style={{ cursor: "pointer" }} />
                <FaEdit onClick={() => editContact(contact)} style={{ cursor: "pointer" }} />
              </div>
            </div>
          ))
        ) : (
          <div style={{ textAlign: "center", color: "red", marginTop: "20px" }}>
            No Results Found
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal show fade d-block">
          <div className="modal-dialog" style={{ maxWidth: "500px", width: "100%" }}>
            <div className="modal-content" style={{ minHeight: "400px" }}>

              <div className="modal-header">
                <h5 className="modal-title">
                  {editId ? "Edit Contact" : "Add Contact"}
                </h5>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <div className="modal-body">

                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  className="form-control mb-2"
                  value={newContact.name}
                  onChange={handleChange}
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="form-control mb-2"
                  value={newContact.email}
                  onChange={(e) => {
                    setNewContact({
                      ...newContact,
                      email: e.target.value
                    });
                  }}
                />
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone"
                  className="form-control mb-2"
                  value={newContact.phone}
                  maxLength="10"
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");
                    setNewContact({ ...newContact, phone: value });
                  }}
                />

                <input
                  type="Address"
                  name="Address"
                  placeholder="Address"
                  className="form-control mb-2"
                  value={newContact.Address}
                  onChange={handleChange}
                />

              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Reset
                </button>

                <button
                  className="btn btn-success"
                  onClick={editId ? updateContact : addContact}
                >
                  {editId ? "Update Contact" : "Save Contact"}
                </button>

              </div>

            </div>
          </div>
        </div>

      )}


      {viewContact && (
        <div className="modal show fade d-block">
          <div className="modal-dialog" style={{ maxWidth: "380px", margin: "auto" }}>
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">Contact Details</h5>
                <button
                  className="btn-close"
                  onClick={() => setViewContact(null)}
                ></button>
              </div>

              <div className="modal-body">
                <p><strong>Name:</strong> {viewContact.name}</p>
                <p><strong>Email:</strong> {viewContact.email}</p>
                <p><strong>Phone:</strong> {viewContact.phone}</p>
                <p><strong>Address:</strong> {viewContact.Address}</p>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setViewContact(null)}
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );




}

export default ContactList;