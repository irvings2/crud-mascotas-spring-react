import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  AppBar,
  Toolbar,
  Typography,
  Box,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Grid,
} from "@mui/material";
import PetsIcon from "@mui/icons-material/Pets";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import { IconButton } from "@mui/material";

function App() {
  const [mascotas, setMascotas] = useState([]);
  const [nuevaMascota, setNuevaMascota] = useState({ nombre: "", especie: "" });

  const API_URL = "http://localhost:8080/api/mascotas";

  // Obtener mascotas
  const obtenerMascotas = () => {
    axios
      .get(API_URL)
      .then((response) => setMascotas(response.data))
      .catch((error) => console.error("Error al obtener mascotas:", error));
  };

  useEffect(() => {
    obtenerMascotas();
  }, []);

  // Manejar cambios en el formulario
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNuevaMascota({ ...nuevaMascota, [name]: value });
  };

  // Guardar nueva mascota
  const guardarMascota = (e) => {
    e.preventDefault();
    if (!nuevaMascota.nombre || !nuevaMascota.especie) return; // Validación simple

    axios
      .post(API_URL, nuevaMascota)
      .then(() => {
        obtenerMascotas(); // Recargar lista
        setNuevaMascota({ nombre: "", especie: "" }); // Limpiar formulario
      })
      .catch((error) => console.error("Error al guardar mascota:", error));
  };

  const eliminarMascota = (id) => {
    if (window.confirm("¿Estás seguro de eliminar esta mascota?")) {
      axios
        .delete(`${API_URL}/${id}`)
        .then(() => {
          obtenerMascotas(); // Refrescar la lista tras borrar
        })
        .catch((error) => console.error("Error al eliminar:", error));
    }
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Barra de Navegación Moderna */}
      <AppBar position="static" color="primary">
        <Toolbar>
          <PetsIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Gestión de Mascotas
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Contenido Principal */}
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Grid container spacing={3}>
          {/* Sección del Formulario */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, display: "flex", flexDirection: "column" }}>
              <Typography variant="h6" gutterBottom color="primary">
                Añadir Nueva Mascota
              </Typography>
              <Box
                component="form"
                onSubmit={guardarMascota}
                noValidate
                sx={{ mt: 1 }}
              >
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="nombre"
                  label="Nombre de la Mascota"
                  value={nuevaMascota.nombre}
                  onChange={handleInputChange}
                />
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="especie"
                  label="Especie (ej. Perro)"
                  value={nuevaMascota.especie}
                  onChange={handleInputChange}
                />
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  startIcon={<AddCircleIcon />}
                  sx={{ mt: 3, mb: 2 }}
                >
                  Guardar Mascota
                </Button>
              </Box>
            </Paper>
          </Grid>

          {/* Sección de la Tabla */}
          <Grid item xs={12} md={8}>
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 650 }} aria-label="tabla de mascotas">
                <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
                  <TableRow>
                    <TableCell>
                      <strong>ID</strong>
                    </TableCell>
                    <TableCell>
                      <strong>Nombre</strong>
                    </TableCell>
                    <TableCell>
                      <strong>Especie</strong>
                    </TableCell>
                    <TableCell align="center">
                      <strong>Acciones</strong>
                    </TableCell>{" "}
                    {/* Nueva columna */}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {mascotas.map((m) => (
                    <TableRow key={m.id} hover>
                      <TableCell>{m.id}</TableCell>
                      <TableCell>{m.nombre}</TableCell>
                      <TableCell>{m.especie}</TableCell>
                      <TableCell align="center">
                        <IconButton
                          color="error"
                          onClick={() => eliminarMascota(m.id)}
                          title="Eliminar"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default App;
