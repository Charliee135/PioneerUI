import React, {useState} from 'react';
import {FlatList, Text, TouchableOpacity, View} from 'react-native';
import {styles} from '../styles/partnerChatStyle';
import {Icon, Input} from '@ui-kitten/components';

export const PartnerChat = ({navigation}): React.ReactElement => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');

  const sendMessage = () => {
    if (inputText.trim() === '') {
      return;
    }

    const newMessage = {
      id: Date.now().toString(),
      text: inputText,
      time: new Date().toLocaleTimeString(),
      isSender: true,
    };

    setMessages([...messages, newMessage]);
    setInputText('');
  };

  const renderMessage = ({item}) => (
    <View
      style={[
        styles.messageContainer,
        item.isSender ? styles.senderMessage : styles.receiverMessage,
      ]}>
      <Text style={styles.messageText}>{item.text}</Text>
      <Text style={styles.messageTime}>{item.time}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerWrapper}>
        <View style={styles.leftContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon
              name="arrow-ios-back-outline"
              width={33}
              height={33}
              fill="black"
            />
          </TouchableOpacity>
          <View style={styles.leftContent}>
            <Text style={styles.userName}>Aaaa</Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <TouchableOpacity>
                <Icon
                  name="radio-button-on"
                  width={15}
                  height={15}
                  fill="green"
                />
              </TouchableOpacity>
              <Text style={{marginLeft: 5, textAlign: 'center'}}>当前在线</Text>
            </View>
          </View>
        </View>
        <Icon
          name="more-horizontal"
          width={33}
          height={33}
          fill="black"
          style={{marginRight: 12}}
        />
      </View>

      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={item => item.id}
        style={styles.messagesList}
        inverted={false}
      />

      <View style={styles.bottomWrapper}>
        <View style={styles.bottomContainer}>
          <TouchableOpacity>
            <Icon
              name="volume-up-outline"
              width={25}
              height={25}
              style={{marginRight: 8, marginLeft: 5}}
            />
          </TouchableOpacity>
          <Input
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={sendMessage}
          />
          <TouchableOpacity>
            <Icon
              name="smiling-face-outline"
              width={25}
              height={25}
              style={{marginRight: 10, marginLeft: 10}}
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <Icon
              name="plus-circle-outline"
              width={25}
              height={25}
              style={{marginRight: 5}}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
