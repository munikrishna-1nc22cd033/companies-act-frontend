const handleSubmit = async () => {
  try {
    if (!name) return;

    await api.post("/create", {
      companyName: name
    });

    setName("");
    refresh();
  } catch (err) {
    console.log("POST Error:", err);
  }
};