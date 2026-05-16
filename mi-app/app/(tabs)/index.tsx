import { View, Image, Text, StyleSheet, ScrollView } from 'react-native'; // <-- Importamos ScrollView

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>FlexDirection with Maxie 33!</Text>

      {/* Cambiamos la View por un ScrollView horizontal */}
      <ScrollView 
        horizontal={true} // <-- Activa el scroll de izquierda a derecha
        showsHorizontalScrollIndicator={false} // <-- Oculta la barrita de scroll fea de abajo (opcional)
        contentContainerStyle={styles.scrollContainer} // <-- Estilo especial para el contenido interno
      >
        <Image source={require('../../assets/images/Maxi1.jpg')} style={styles.image} />
        <Image source={require('../../assets/images/Maxi2.jpg')} style={styles.image} />
        <Image source={require('../../assets/images/Maxi3.jpg')} style={styles.image} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#131111',
  },
  title: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 100, // Le damos un espacio arriba para que no choque con la barra del cel
    marginBottom: -60,
  },
  // Reemplazamos row por este contenedor para el ScrollView
  scrollContainer: {
    flexDirection: 'row', // Sigue manteniendo las imágenes en fila horizontal oshi shi
    alignItems: 'center',  // Centra las imágenes verticalmente en su espacio
    paddingHorizontal: 20, // Espacio al inicio y al final del scroll
    gap: 15, // Crea una separación automática de 15px entre cada imagen sin romper el diseño
  },
  image: {
    width: 300,
    height: 300,
    borderRadius: 10,
  },
});