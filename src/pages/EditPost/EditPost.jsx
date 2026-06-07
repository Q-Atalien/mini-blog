import styles from "./EditPost.module.css";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuthValue } from "../../context/AuthContext";
import { useFetchDocument } from "../../hooks/useFetchDocument";
import { useUpdateDocument } from "../../hooks/useUpdateDocument";

const EditPost = () => {
  const { id } = useParams();
  const { document: post, loading } = useFetchDocument("posts", id);

  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [body, setBody] = useState("");
  const [tags, setTags] = useState("");
  const [formError, setFormError] = useState("");
  const { user } = useAuthValue();

  useEffect(() => {
    if (!post) return;

    setTitle(post.title);
    setBody(post.body);
    setImage(post.image);

    const textTags = post.tagArray.join(", ");
    setTags(textTags);
  }, [post]);

  const { updateDocument, response } = useUpdateDocument("posts");

  const navigate = useNavigate();

  if (loading) {
    return <p>Carregando...</p>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    let error = "";

    try {
      new URL(image);
    } catch {
      error = "A imagem precisa ser uma url";
      setFormError(error);
    }

    const tagArray = tags.split(",").map((tag) => tag.trim().toLowerCase());

    if (!title || !image || !tags || !body) {
      error = "Preencha todos os campos";
      setFormError(error);
    }

    if (error) return;

    const data = {
      title,
      image,
      body,
      tagArray,
      uid: user.uid,
      createdBy: user.displayName,
    };

    updateDocument(id, data);

    navigate("/dashboard");
  };

  return (
    <div className={styles.edit_post}>
      {post && (
        <>
          <h2>Editando Post {post.title}</h2>
          <p>Altere os dados do post como desejar</p>

          <form onSubmit={handleSubmit}>
            <label>
              <span>Titulo:</span>
              <input
                type="text"
                name="title"
                required
                placeholder="Pense em um titulo..."
                onChange={(e) => setTitle(e.target.value)}
                value={title}
              />
            </label>
            <label>
              <span>URL da Imagem</span>
              <input
                type="text"
                name="image"
                required
                placeholder="Insira a url da imagem"
                onChange={(e) => setImage(e.target.value)}
                value={image}
              />
            </label>
            <p className={styles.preview_txt}>Preview da image atual:</p>
            <img
              className={styles.image_preview}
              src={post.image}
              alt={post.title}
            />
            <label>
              <span>Sobre o Post</span>
              <textarea
                type="text"
                name="body"
                required
                placeholder="Insira sobre o post"
                onChange={(e) => setBody(e.target.value)}
                value={body}
              ></textarea>
            </label>
            <label>
              <span>Tags</span>
              <input
                type="text"
                name="tags"
                required
                placeholder="Insira tags separadas por virgula"
                onChange={(e) => setTags(e.target.value)}
                value={tags}
              />
            </label>
            {!response.loading && <button className="btn">Editar</button>}
            {response.loading && (
              <button className="btn" disabled>
                Aguarde...
              </button>
            )}
            {response.error && <p className="error">{response.error}</p>}
            {formError && <p className="error">{formError}</p>}
          </form>
        </>
      )}
    </div>
  );
};

export default EditPost;
