import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { evaluate } from "mathjs";

export default function App() {
  const [getValues, setValues] = useState("");
  const [getOperation, setOperation] = useState([]);
  const [getResult, setResult] = useState();

  const handleClick = (value) => {
    if (getValues.length > 15 && !isNaN(Number(value))) {
      alert("No es posible introducir más de 15 dígitos.");
    } else if (getValues.length <= 15 && !isNaN(Number(value))) {
      setValues(getValues + value);
    } else if (isNaN(Number(value)) && value == ".") {
      if (getValues.length == 0) {
        setValues("0" + value);
      } else {
        setValues(getValues + value);
      }
    } else if (isNaN(Number(value))) {
      if(getValues.match(/[(-]/g)){
        setValues(getValues+")");
        value = ")"+value;
      }
      if (value == "C") {
        setOperation([]);
        setValues("");
        setResult();
      } else if (value == "=") {
        if (isNaN(getOperation.findLast((element) => element)) && getOperation.findLast((element) => element) != ")" && getValues.length == 0) {
          alert("El formato no es válido.");
        } else if (isNaN(getOperation.findLast((element) => element)) && getValues.length > 0) {
          setValues("");
          setOperation([...getOperation, getValues]);
          doit([...getOperation, getValues]);
        } else {
          setValues("");
          doit(getOperation);
        }
      } else if (value == "()") {
        var open = (getOperation.join("").match(/[(]/g) || []).length;
        var close = (getOperation.join("").match(/[)]/g) || []).length;
        if (open>close)
          value = ")";
        else
          value = "(";

        setValues("");
        if (getValues.length > 0) {
          setOperation([...getOperation, getValues, value]);
        } else {
          setOperation([...getOperation, value]);
        }
      } else if (value == "+/-"){
        setValues("(-"+getValues);
      } else {
        if (isNaN(getOperation.findLast((element) => element)) && getValues.length == 0 && (getOperation.findLast((element) => element) != "(" && getOperation.findLast((element) => element) != ")")) {
          setOperation([getOperation.slice(0,-1), value]);
        } else {
          setOperation([...getOperation, getValues, value]);
          setValues("");
        }
      }
    }
  };

  function doit(operation) {
    var open = (getOperation.join("").match(/[(]/g) || []).length;
    var close = (getOperation.join("").match(/[)]/g) || []).length;
    if(open != close){
      alert("Error de formato");
      return;
    }
    const result = evaluate(operation.join(""));
    setResult(result);
  }

  return (
    <View className="flex-1 items-center justify-center bg-slate-900 pt-6">
      <StatusBar style="light" />
      <View className="grid grid-rows-2 w-full h-full px-6">
        <View className="shadow-lg max-h-1/4 grid grid-rows-2 gap-4 justify-between py-10">
          <View className="shadow-lg">
            <Text className="text-white text-4xl font-bold py-2 text-right">
              {getValues}
            </Text>
          </View>
          <View className="shadow-lg">
            <Text className="text-white text-2xl font-bold py-2 text-right">
              {getOperation}
            </Text>
          </View>
          <View className="shadow-lg">
            <Text className="text-white text-4xl font-bold py-2 text-right">
              {getResult}
            </Text>
          </View>
        </View>
        <View className="flex-row flex-wrap pt-8 shadow-lg h-1/2 border-t-[0.5px] border-white mt-2">
          {[
            "C",
            "()",
            "%",
            "/",
            "9",
            "8",
            "7",
            "*",
            "6",
            "5",
            "4",
            "-",
            "3",
            "2",
            "1",
            "+",
            "+/-",
            "0",
            ".",
            "=",
          ].map((item) => (
            <View key={item} className="w-1/4 py-1 px-2 h-1/5">
              <Pressable
                onPress={() => {
                  handleClick(item);
                }}
                className="bg-slate-800 flex-1 items-center justify-center rounded-full active:bg-gray-500"
              >
                <Text className="text-white text-4xl font-bold">{item}</Text>
              </Pressable>
            </View>
          ))}
        </View>
        <Text className="text-white text-center mt-2">Copyright Medwini 💕</Text>
      </View>
    </View>
  );
}
