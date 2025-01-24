import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import styles from './styles'
import { pixelRatioLayoutSize, SIZES } from '../../../utils/theme'
import { useTranslation } from '../../../contexts/TranslationContext'
type ButtonProps = {
    goToAddNewPost: () => void,

}
const index = ({ goToAddNewPost }: ButtonProps) => {
    const { translations } = useTranslation();

    return (
        <TouchableOpacity
            onPress={goToAddNewPost}
            style={[
                styles.buttonContainer,

                // translations["post"]?.length > 4 && {
                //     width: SIZES.width * 0.8,// pixelRatioLayoutSize(60),
                //     left: -14,
                // },
            ]}>
            <Text
                allowFontScaling={false}
                onPress={goToAddNewPost}
                style={{
                    ...styles.addButtonText,
                }}>
                {translations["post"]}
            </Text>
            {/* <Image
                source={require('../../assets/img/add_bg.png')}
                resizeMode="contain"
                style={{
                    height:
                        translations["post"]?.length > 4
                            ? pixelRatioLayoutSize(300)
                            : pixelRatioLayoutSize(200),
                    width:
                        translations["post"]?.length > 4
                            ? pixelRatioLayoutSize(135)
                            : pixelRatioLayoutSize(120),
                    position: 'absolute',
                    opacity: 0.9,
                }}
            /> */}
        </TouchableOpacity>
    )
}

export default index