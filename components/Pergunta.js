import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";


export default function Perguntas() {
  const perguntas = [
    {
      pergunta: "Qual a capital da França?",
      alternativas: ["Berlim", "Londres", "Paris", "Roma"],
      respostaCorreta: "Paris",
    },
    {
      pergunta: "Quanto é 2 + 2?",
      alternativas: ["3", "4", "5", "22"],
      respostaCorreta: "4",
    },
     {
      pergunta: "Quanto é 10 elevado a 0",
      alternativas: ["1", "10", "0", "100"],
      respostaCorreta: "1",
    },
  ];

  const [indice, setIndice] = useState(0);
  const [feedback, setFeedback] = useState(""); // mensagem na tel


  function verificarResposta(alternativa) {
    
    if (alternativa === perguntas[indice].respostaCorreta) {
      setFeedback("✅ Acertou!");
      // Só avança se acertar
      if (indice < perguntas.length - 1) {
        setIndice(indice + 1);
      } else {
        setFeedback("🏁 Fim do quiz!");
      }
    } else {
      setFeedback("❌ Errou! Tente novamente.");
      // aqui não muda o índice, fica na mesma pergunta
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.pergunta}>{perguntas[indice].pergunta}</Text>

      {perguntas[indice].alternativas.map((alt, i) => (
        <View key={i} style={styles.botao}>
          <Button title={alt} onPress={() => verificarResposta(alt)} />
        </View>
      ))}

      {/* Feedback abaixo */}
      <Text style={styles.feedback}>{feedback}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  pergunta: { fontSize: 22, marginBottom: 20, textAlign: "center" },
  botao: { marginVertical: 5, width: "60%" },
  feedback: { marginTop: 20, fontSize: 18 },
});