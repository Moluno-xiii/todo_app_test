interface Props {
  images: {
    url: string;
    name: string;
  }[];
}

const Image: React.FC<Props> = ({ images }) => {
  if (images.length < 1) return null;
  return (
    <ul>
      {images.map((image) => (
        <li key={image.url}>
          <img src={image.url} alt={image.name} />
        </li>
      ))}
    </ul>
  );
};

export default Image;
