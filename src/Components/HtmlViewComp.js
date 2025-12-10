import React from 'react';
import {View, useWindowDimensions} from 'react-native';
import RenderHtml from 'react-native-render-html';
import {useSelector} from 'react-redux';
import colors from '../styles/colors';
import fontFamily from '../styles/fontFamily';
import {moderateScale, textScale} from '../styles/responsiveSize';
import {MyDarkTheme} from '../styles/theme';

const HtmlViewComp = ({plainHtml = null, numOfLine = 2, ...props}) => {
  const theme = useSelector((state) => state?.initBoot?.themeColor);
  const isDarkMode = theme;
  const { width } = useWindowDimensions();
  
  const htmlContent = `<div>${plainHtml || ''}</div>`;
  
  const tagsStyles = {
    div: {
      fontSize: textScale(9),
      fontFamily: fontFamily.regular,
      lineHeight: moderateScale(14),
      color: isDarkMode ? MyDarkTheme.colors.text : colors.textGreyE,
      textAlign: 'left',
    },
  };

  return (
    <View style={{maxHeight: 40}}>
      <RenderHtml
        contentWidth={width}
        source={{html: htmlContent}}
        tagsStyles={tagsStyles}
        {...props}
      />
    </View>
  );
};

export default React.memo(HtmlViewComp);
