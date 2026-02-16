import "../stylesheets/user.css"

export const User = ({image, nombre, estado}) => {
  return (
    <>
   <div class="character-card">
        <div class="card-header">
            <div class="character-image">
                <img src={image} alt="Character"/>
            </div>
            <div class="character-info">
                {/* <h1 class="character-name">{nombre}</h1> */}
                <div class="status">
                    <span class="status-dot"></span>
                    <span class="status-text">{estado}</span>
                </div>
            </div>
        </div>
        
        <div class="card-body">
            <div class="info-section">
                <p class="info-label">Last known location:</p>
                <p class="info-value">Earth 🌍 (Replacement Dimension)</p>
            </div>
        </div>
    </div>
    </>
  );
};



