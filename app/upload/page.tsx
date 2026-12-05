export default function Upload() {
    return (
        <main>
        <h1>Upload clothing</h1>
        <form>
            <label htmlFor="photo">Clothing photo</label>
            <input id="photo" name="photo" type="file" accept="image/*" />
            <button type="submit">Submit</button>
        </form>
        </main>
    );
}