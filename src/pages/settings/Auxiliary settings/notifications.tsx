import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {styles} from '../styles/notificationStyle';
import {Divider, Icon, Toggle, ToggleProps} from '@ui-kitten/components';

const useToggleState = (initialState = true): ToggleProps => {
  const [checked, setChecked] = React.useState(initialState);

  const onCheckedChange = (isChecked): void => {
    setChecked(isChecked);
  };

  return {checked, onChange: onCheckedChange};
};

export const Notifications = ({navigation}): React.ReactElement => {
  const remenberToggleState = useToggleState();
  const likesToggleState = useToggleState();
  const attentionsToggleState = useToggleState();
  const commentsToggleState = useToggleState();
  const atToggleState = useToggleState();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-ios-back" width={33} height={33} />
        </TouchableOpacity>
        <Text style={styles.title}>Notifications</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.bodyContainer}>
          <View style={styles.rowContainer}>
            <Text style={styles.Text}>Remember login information</Text>
            <Toggle status="info" {...remenberToggleState} />
          </View>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.bodyContainer}>
          <View style={styles.rowContainer}>
            <Text style={styles.Text}>Likes</Text>
            <Toggle status="info" {...likesToggleState} />
          </View>
          <Divider />
          <View style={styles.rowContainer}>
            <Text style={styles.Text}>New attentions</Text>
            <Toggle status="info" {...attentionsToggleState} />
          </View>
          <Divider />
          <View style={styles.rowContainer}>
            <Text style={styles.Text}>Comments</Text>
            <Toggle status="info" {...commentsToggleState} />
          </View>
          <Divider />
          <View style={styles.rowContainer}>
            <Text style={styles.Text}>@</Text>
            <Toggle status="info" {...atToggleState} />
          </View>
          <Divider />
        </View>

        <View style={styles.body}>
          <View style={styles.bodyContainer}>
            <TouchableOpacity style={styles.rowContainer}>
              <Text style={styles.Text}>Private Messages</Text>
              <View style={styles.rowRight}>
                <Text style={styles.context}>All</Text>
                <Icon
                  name="arrow-ios-forward"
                  width={15}
                  height={15}
                  fill="grey"
                />
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.rowContainer}>
              <Text style={styles.Text}>Followed author updates</Text>
              <View style={styles.rowRight}>
                <Text style={styles.context}>Accept</Text>
                <Icon
                  name="arrow-ios-forward"
                  width={15}
                  height={15}
                  fill="grey"
                />
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.rowContainer}>
              <Text style={styles.Text}>Content recommendations</Text>
              <View style={styles.rowRight}>
                <Text style={styles.context}>All</Text>
                <Icon
                  name="arrow-ios-forward"
                  width={15}
                  height={15}
                  fill="grey"
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};
