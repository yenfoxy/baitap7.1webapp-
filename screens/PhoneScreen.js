
import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";

export default function PhoneScreen({ navigation }) {
  const [phone, setPhone] = useState("");

  const validatePhone = () => {
    const regex = /^(0|\+84)[0-9]{9}$/;

    if (regex.test(phone)) {
      navigation.navigate("Home");
    } else {
      Alert.alert("Lỗi", "Số điện thoại không hợp lệ!");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Validation số điện thoại</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập số điện thoại"
        keyboardType="numeric"
        value={phone}
        onChangeText={setPhone}
      />

      <Button title="Xác nhận" onPress={validatePhone} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
    textAlign: "center",
    fontWeight: "bold"
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 20,
    borderRadius: 5
  }
});
