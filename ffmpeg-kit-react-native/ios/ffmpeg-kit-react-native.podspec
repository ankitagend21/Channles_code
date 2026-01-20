Pod::Spec.new do |s|
  s.name         = 'ffmpeg-kit-react-native'
  s.version      = '6.0.2'
  s.summary      = 'Custom FFmpeg bridge for React Native'
  s.author       = { 'You' => 'you@example.com' }
  s.license      = { :type => 'MIT' }
  s.homepage     = 'https://example.com'
  s.source       = { :path => '.' }

  s.platform     = :ios, '12.0'
  s.requires_arc = true
  
  s.source_files = '*.{h,m,mm}'
  s.vendored_frameworks = 'Frameworks/*.xcframework'
  s.dependency 'React-Core'
  
  s.pod_target_xcconfig = {
    'OTHER_LDFLAGS' => '-framework ffmpegkit -framework libavcodec -framework libavdevice -framework libavfilter -framework libavformat -framework libavutil -framework libswresample -framework libswscale'
  }

end
