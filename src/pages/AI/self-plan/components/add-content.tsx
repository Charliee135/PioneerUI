import {Icon} from '@ui-kitten/components';
import React, {useState} from 'react';
import {TextInput, TouchableOpacity, View} from 'react-native';
import {styles} from '../styles/addContentStyle';

export const AddContent = ({
  value,
  onChangeText,
  onDelete,
}): React.ReactElement => {
  const [isCheckable, setIsCheckable] = useState(false);
  return (
    <View style={styles.addContentContainer}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <TouchableOpacity onPress={() => setIsCheckable(!isCheckable)}>
          <Icon
            name={isCheckable ? 'checkmark-square' : 'square'}
            width={25}
            height={25}
            fill="#707275"
          />
        </TouchableOpacity>
        <TextInput
          style={[
            styles.input,
            {textDecorationLine: isCheckable ? 'line-through' : 'none'},
          ]}
          placeholder="添加一些物品"
          value={value}
          onChangeText={onChangeText}
        />
      </View>

      <TouchableOpacity style={{alignItems: 'center'}} onPress={onDelete}>
        <Icon
          name="close"
          width={22}
          height={22}
          fill="#707275"
          style={{marginRight: 15}}
        />
      </TouchableOpacity>
    </View>
  );
};
