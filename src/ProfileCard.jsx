export const ProfileCard = ({ image, title, handle, description }) => {
  return (
    <div class="card">
      <div class="card-image">
        <figure class="image is-1by1">
          <img src={image} alt="pda logo image" />
        </figure>
      </div>
      <div class="card-content">

          <div class="media-content">
            <p class="title is-4">{title}</p>
            <p class="subtitle is-6">{handle}</p>
          </div>

        <div class="content content-height">{description}</div>
      </div>
    </div>
  );
};
