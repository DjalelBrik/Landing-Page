import "./box.css";

export default function Box({ title, description, Icon }) {
  return (
    <div className="Box">
      <div>
        <Icon 
          style={{ 
            color: "blue",
            backgroundColor: "rgba(11, 136, 253, 0.21)",
            padding: "10px",
            borderRadius: "8px"
          }} 
        />
      </div>

      <div className="description">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}
