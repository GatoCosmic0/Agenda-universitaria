import React from "react";
import { Button, View, Text, StyleSheet } from "react-native";

export default function Actividad({ actividad, borrarActividad, completarActividad }) {
    return (
        <View style={[styles.card, actividad.completado && styles.completado]}>
            <Text style={[
                styles.texto,
                actividad.completado && styles.textoCompletado
            ]}>
                {actividad.descripcion}
            </Text>
            <View style={styles.botones}>
                <Button
                    title={actividad.completado ? "Completado" : "Pendiente"}
                    onPress={() => completarActividad(actividad.id)}
                />
                <Button
                    title="Eliminar"
                    color="red"
                    onPress={() => borrarActividad(actividad.id)}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        padding: 15,
        marginVertical: 8,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    completado: {
        backgroundColor: "#d4edda",
    },
    texto: {
        fontSize: 16,
        marginBottom: 8,
    },
    textoCompletado: {
        textDecorationLine: "line-through",
        color: "#555",
    },
    botones: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
});
