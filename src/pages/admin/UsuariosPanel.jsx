import React, { useEffect, useState } from "react";
import { userService } from "../../services/usersService.js";
import Header from "../../components/public/Header";
import Footer from "../../components/public/Footer";

const UsuariosPanel = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const [search, setSearch] = useState("");
  const [editingUser, setEditingUser] = useState(null);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    fullName: "",
    phone: "",
    roleId: 1, // Valor fijo
  });

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await userService.getAll();
        setUsers(data);
      } catch (err) {
        console.error(err);
        setError("Error al cargar usuarios");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Crear nuevo usuario
  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await userService.create(formData);
      setSuccess("Usuario creado correctamente ✅");
      setError(null);
      setFormData({
        username: "",
        email: "",
        password: "",
        fullName: "",
        phone: "",
        roleId: 1,
      });
      const updated = await userService.getAll();
      setUsers(updated);
    } catch (err) {
      console.error("Error al crear usuario:", err);
      setError(err.response?.data || "No se pudo crear el usuario.");
    } finally {
      setLoading(false);
    }
  };

  // Editar usuario existente
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await userService.update(editingUser.userId, {
        username: editingUser.username,
        email: editingUser.email,
        fullName: editingUser.fullName,
        phone: editingUser.phone,
      });
      setSuccess("Usuario actualizado correctamente ✅");
      setError(null);
      setEditingUser(null);
      const updated = await userService.getAll();
      setUsers(updated);
    } catch (err) {
      console.error("Error al actualizar usuario:", err);
      setError("No se pudo actualizar el usuario.");
    }
  };

  // Eliminar usuario
  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este usuario?")) return;
    try {
      await userService.delete(id);
      setUsers(users.filter((u) => u.userId !== id));
    } catch {
      setError("Error al eliminar el usuario.");
    }
  };

  // Buscar por username
  const handleSearch = async () => {
    if (!search.trim()) return;
    try {
      const user = await userService.getByUsername(search);
      setUsers([user]);
      setSuccess(`Usuario encontrado: ${user.username}`);
      setError(null);
    } catch (err) {
      setError("Usuario no encontrado.");
    }
  };

  if (loading) return <div className="text-center mt-10">Cargando...</div>;

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 py-10 px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-6">
          <h1 className="text-2xl font-bold text-center mb-6">
            Gestión de Usuarios 👥
          </h1>

          {error && <p className="bg-red-100 text-red-700 p-3 mb-3 rounded">{error}</p>}
          {success && <p className="bg-green-100 text-green-700 p-3 mb-3 rounded">{success}</p>}

          <div className="flex flex-col md:flex-row gap-3 mb-6">
            <input
              type="text"
              placeholder="Buscar por username..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border p-2 rounded-lg flex-1"
            />
            <button
              onClick={handleSearch}
              className="bg-purple-400 text-white px-4 py-2 rounded-lg hover:bg-purple-500"
            >
              Buscar
            </button>
            <button
              onClick={async () => {
                setLoading(true);
                const data = await userService.getAll();
                setUsers(data);
                setLoading(false);
              }}
              className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-lg"
            >
              Ver todos
            </button>
          </div>

          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <input
              type="text"
              placeholder="Username"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className="border p-2 rounded-lg"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="border p-2 rounded-lg"
              required
            />
            <input
              type="password"
              placeholder="Contraseña"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="border p-2 rounded-lg"
              required
            />
            <input
              type="text"
              placeholder="Nombre completo"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="border p-2 rounded-lg"
            />
            <input
              type="text"
              placeholder="Teléfono"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="border p-2 rounded-lg"
            />
            <button
              type="submit"
              className="col-span-1 md:col-span-2 bg-pink-400 text-white py-2 rounded-lg hover:bg-pink-500"
            >
              Registrar Usuario
            </button>
          </form>

          {editingUser && (
            <div className="bg-gray-100 p-6 rounded-xl mb-6">
              <h2 className="font-bold text-lg mb-3">Editar Usuario</h2>
              <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={editingUser.username}
                  onChange={(e) => setEditingUser({ ...editingUser, username: e.target.value })}
                  className="border p-2 rounded-lg"
                />
                <input
                  type="email"
                  value={editingUser.email}
                  onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                  className="border p-2 rounded-lg"
                />
                <input
                  type="text"
                  value={editingUser.fullName || ""}
                  onChange={(e) => setEditingUser({ ...editingUser, fullName: e.target.value })}
                  className="border p-2 rounded-lg"
                  placeholder="Nombre completo"
                />
                <input
                  type="text"
                  value={editingUser.phone || ""}
                  onChange={(e) => setEditingUser({ ...editingUser, phone: e.target.value })}
                  className="border p-2 rounded-lg"
                  placeholder="Teléfono"
                />
                <button
                  type="submit"
                  className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                >
                  Guardar cambios
                </button>
                <button
                  onClick={() => setEditingUser(null)}
                  type="button"
                  className="bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500"
                >
                  Cancelar
                </button>
              </form>
            </div>
          )}

          {/* 📋 Tabla */}
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 text-sm">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="p-2 border">ID</th>
                  <th className="p-2 border">Username</th>
                  <th className="p-2 border">Email</th>
                  <th className="p-2 border">Estado</th>
                  <th className="p-2 border">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.userId} className="text-center border-t">
                    <td className="p-2">{u.userId}</td>
                    <td className="p-2">{u.username}</td>
                    <td className="p-2">{u.email}</td>
                    <td className="p-2">{u.isActive ? "Activo" : "Inactivo"}</td>
                    <td className="p-2 flex justify-center gap-2">
                      <button
                        onClick={() => setEditingUser(u)}
                        className="bg-yellow-300 text-white px-3 py-1 rounded-lg hover:bg-yellow-500"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(u.userId)}
                        className="bg-pink-400 text-white px-3 py-1 rounded-lg hover:bg-pink-600"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default UsuariosPanel;
