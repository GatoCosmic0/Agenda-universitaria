import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';
import Actividad from './Actividad';

export default function Actividades() {
    const [actividades, setActividades] = useState([
        { id: 1, descripcion: '1a. catedra de ingenieria', completado: true },
        { id: 2, descripcion: 'platica de servicio social', completado: false },
        { id: 3, descripcion: 'baja de materias AGO-DIC 2024', completado: false },
        { id: 4, descripcion: 'programacion movil', completado: true },
        { id: 5, descripcion: 'programacion web', completado: true },
    ]);

    const [descripcion, setDescripcion] = useState('');

    function agregarActividad() {
        if (descripcion.trim() === '') return;
        const nuevaActividad = { id: Date.now(), descripcion, completado: false };
        setActividades([...actividades, nuevaActividad]);
        setDescripcion('');
    }

    function borrarActividad(id: number) {
        setActividades(actividades.filter(elemento => elemento.id !== id));
    }

    function completarActividad(id: number) {
        setActividades(actividades.map(
            elemento => (elemento.id === id ?
                { ...elemento, completado: !elemento.completado }
                :
                elemento)));
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Agenda Universitaria</Text>

            <TextInput
                value={descripcion}
                onChangeText={setDescripcion}
                placeholder="Nueva actividad"
                style={styles.input}
            />

            <Button title="Agregar Actividad" onPress={agregarActividad} />

            <Text style={styles.subtitle}>Lista de actividades</Text>

            <FlatList
                data={actividades}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <Actividad
                        actividad={item}
                        borrarActividad={borrarActividad}
                        completarActividad={completarActividad}
                    />
                )}
                contentContainerStyle={{ paddingBottom: 20 }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f4f4f4',
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
        color: '#222',
    },
    subtitle: {
        fontSize: 20,
        marginTop: 20,
        marginBottom: 10,
        fontWeight: '600',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        padding: 10,
        marginBottom: 10,
        backgroundColor: '#fff',
    },
});
