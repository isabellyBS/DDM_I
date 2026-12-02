import
{ Text, View, TextInput, Button, Image, TouchableOpacity, Alert,}
from 'react-native';
import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase/firebase';

import estilos from './Estilo';

export default function Home({ navigation }) {

return (
    <View style={estilos.container}>


        <Text style={estilos.texto}>
            Home
        </Text>

        <TouchableOpacity
            onPress={() => navigation.navigate('Login')}
        >
            <Text style={estilos.botao}>
                Voltar para a area de login.
            </Text>
        </TouchableOpacity>

                <TouchableOpacity
            onPress={() => navigation.navigate('Editar')}
        >
            <Text style={estilos.botao}>
                Editar minha conta (email e senha)
            </Text>
        </TouchableOpacity>
    </View>
);
}