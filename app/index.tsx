import React from "react";
import { View } from "react-native";
import PageView from "react-native-pager-view";
import { SafeAreaView } from "react-native-safe-area-context";
import Homework01_04 from "./Homework01_04";
import Homework02 from "./Homework02";
import Homework03 from "./Homework03";
import Homework05 from "./Homework05";
import Homework06 from "./Homework06";
import Homework07 from "./Homework07";
import Homework08 from "./Homework08";
export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <PageView style={{ flex: 1 }} initialPage={1}>
        <View key="1">
          <Homework01_04></Homework01_04>
        </View>
        <View key="2">
          <Homework02></Homework02>
        </View>
        <View key="3">
          <Homework03></Homework03>
        </View>
        <View key="4">
          <Homework01_04></Homework01_04>
        </View>
        <View key="5">
          <Homework05></Homework05>
        </View>
        <View key="6">
          <Homework06></Homework06>
        </View>
        <View key="7">
          <Homework07></Homework07>
        </View>
        <View key="8">
          <Homework08></Homework08>
        </View>
      </PageView>
    </SafeAreaView>
  );
}
