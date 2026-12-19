import type {ThemeColors} from './theme-colors';

export function getTheme(colors: ThemeColors) {
  const primaryColor = colors.orange;
  const secondaryColor = colors.purple;
  const highlightColor = colors.yellow;

  const errorColor = colors.burgundy;
  const warningColor = colors.yellow;
  const infoColor = colors.purple;

  const editorForeground = `${colors.lightWhite}cc`;
  const editorSoftForeground = `${colors.lightDark}80`;

  return {
    name: colors.name,
    colors: {

      // Base colors
      'foreground': colors.lightWhite,
      'descriptionForeground': colors.lightDark,
      'disabledForeground': colors.lightDark,
      'errorForeground': errorColor,
      'focusBorder': `${colors.lightDark}CC`,
      'widget.border': `${colors.lightWhite}38`,
      'widget.shadow': `${colors.background}80`,
      'selection.background': `${colors.purple}40`,
      'icon.foreground': colors.lightDark,
      'sash.hoverBorder': primaryColor,

      // Modern UI colors
      'surface.background': colors.background,
      'surface.foreground': colors.lightDark,
      'modernTab.activeBackground': colors.background,
      'modernTab.activeForeground': primaryColor,
      'modernTab.hoverBackground': colors.background,
      'modernTab.hoverForeground': secondaryColor,
      'modernEditorTab.activeBackground': colors.backgroundSubtle,

      // Text colors
      'textBlockQuote.background': colors.backgroundMuted,
      'textBlockQuote.border': secondaryColor,
      'textCodeBlock.background': colors.background,
      'textLink.activeForeground': colors.yellow,
      'textLink.foreground': colors.pink,
      'textPreformat.foreground': colors.beige,
      'textPreformat.background': colors.backgroundMuted,
      'textPreformat.border': highlightColor,
      'textSeparator.foreground': highlightColor,

      // Button control
      'button.background': `${primaryColor}CC`,
      'button.foreground': colors.background,
      'button.hoverBackground': primaryColor,
      'button.secondaryBackground': `${colors.darkPurple}CC`,
      'button.secondaryForeground': colors.lightWhite,
      'button.secondaryHoverBackground': colors.darkPurple,
      'checkbox.background': colors.backgroundMuted,

      // Dropdown control
      'dropdown.background': colors.backgroundMuted,
      'dropdown.foreground': colors.lightWhite,
      'dropdown.border': colors.background,

      // Input control
      'input.background': colors.backgroundMuted,
      'input.foreground': colors.lightWhite,
      'input.border': colors.backgroundMuted,
      'input.placeholderForeground': colors.lightDark,
      'inputOption.activeBackground': `${colors.purple}28`,
      'inputOption.activeBorder': colors.yellow,
      'inputOption.activeForeground': colors.lightWhite,
      'inputValidation.errorBackground': `${errorColor}20`,
      'inputValidation.errorBorder': errorColor,
      'inputValidation.warningBackground': `${warningColor}20`,
      'inputValidation.warningBorder': warningColor,
      'inputValidation.infoBackground': `${infoColor}20`,
      'inputValidation.infoBorder': infoColor,

      // Scrollbar control
      'scrollbarSlider.background': `${colors.lightDark}38`,
      'scrollbarSlider.hoverBackground': `${colors.lightDark}60`,
      'scrollbarSlider.activeBackground': `${colors.purple}66`,

      // Badge
      'badge.background': `${primaryColor}40`,
      'badge.foreground': primaryColor,

      // Progress bar
      'progressBar.background': colors.pink,

      // Lists and trees
      'list.activeSelectionBackground': `${colors.darkPurple}80`,
      'list.activeSelectionForeground': colors.lightWhite,
      'list.inactiveSelectionBackground': colors.backgroundMuted,
      'list.inactiveSelectionForeground': colors.lightDark,
      'list.hoverBackground': colors.backgroundMuted,
      'list.hoverForeground': colors.lightDark,
      'list.focusBackground': colors.background,
      'list.focusForeground': colors.lightDark,
      'list.focusOutline': colors.darkPurple,
      'list.errorForeground': errorColor,
      'list.warningForeground': warningColor,
      'tree.indentGuidesStroke': `${colors.darkPurple}A0`,

      // Activity Bar
      'activityBar.foreground': primaryColor,
      'activityBar.background': colors.background,
      'activityBar.inactiveForeground': `${secondaryColor}80`,
      'activityBar.activeBorder': highlightColor,
      'activityBarBadge.background': highlightColor,
      'activityBarBadge.foreground': colors.background,

      // Side bar
      'sideBar.background': colors.background,
      'sideBar.foreground': colors.lightDark,
      'sideBarTitle.foreground': primaryColor,

      // Minimap
      'minimap.selectionHighlight': `${colors.purple}66`,
      'minimap.findMatchHighlight': `${colors.yellow}88`,
      'minimap.errorHighlight': errorColor,
      'minimap.warningHighlight': warningColor,

      // Editor Groups & Tabs
      'editorGroupHeader.tabsBackground': colors.background,

      // Editor colors
      'editor.background': colors.backgroundSubtle,
      'editor.foreground': colors.lightWhite,
      'editorLineNumber.foreground': editorSoftForeground,
      'editorLineNumber.activeForeground': editorForeground,
      'editorCursor.foreground': colors.yellow,
      'editor.selectionBackground': `${colors.yellow}33`,
      'editor.inactiveSelectionBackground': `${colors.darkPurple}33`,
      'editor.selectionHighlightBackground': `${colors.purple}33`,
      'editor.wordHighlightBackground': `${colors.orange}40`,
      'editor.wordHighlightStrongBackground': `${colors.burgundy}40`,
      'editor.findMatchBackground': `${colors.purple}33`,
      'editor.findMatchBorder': colors.purple,
      'editor.findMatchHighlightBackground': `${colors.pink}33`,
      'editor.findMatchHighlightBorder': `${colors.pink}66`,
      'editor.lineHighlightBackground': colors.backgroundMuted,
      'editor.lineHighlightBorder': `${colors.background}00`,
      'editorLink.activeForeground': colors.yellow,
      'editorWhitespace.foreground': editorSoftForeground,
      'editorIndentGuide.background1': editorSoftForeground,
      'editorIndentGuide.activeBackground1': `${colors.orange}CC`,
      'editorInlayHint.foreground': colors.lightDark,
      'editorInlayHint.background': colors.backgroundMuted,
      'editorCodeLens.foreground': colors.lightDark,
      'editorBracketMatch.background': `${colors.purple}19`,
      'editorBracketMatch.border': colors.purple,
      'editorBracketHighlight.foreground1': colors.burgundy,
      'editorBracketHighlight.foreground2': colors.purple,
      'editorBracketHighlight.foreground3': colors.pink,
      'editorBracketHighlight.foreground4': colors.orange,
      'editorBracketHighlight.foreground5': colors.darkPurple,
      'editorBracketHighlight.foreground6': colors.yellow,
      'editorError.foreground': errorColor,
      'editorWarning.foreground': warningColor,
      'editorInfo.foreground': infoColor,
      'editorHint.foreground': colors.beige,
      'editorGutter.background': colors.backgroundSubtle,
      'editorGutter.addedBackground': colors.green,
      'editorGutter.modifiedBackground': colors.purple,
      'editorGutter.deletedBackground': colors.burgundy,

      // Diff editor colors
      'diffEditor.insertedTextBackground': `${colors.green}43`,
      'diffEditor.removedTextBackground': `${colors.burgundy}43`,
      'diffEditor.insertedLineBackground': `${colors.green}33`,
      'diffEditor.removedLineBackground': `${colors.burgundy}33`,

      // Editor widget colors
      'editorWidget.background': colors.backgroundMuted,
      'editorWidget.foreground': colors.lightWhite,
      'editorWidget.border': `${colors.lightDark}38`,
      'editorSuggestWidget.background': colors.background,
      'editorSuggestWidget.border': colors.background,
      'editorSuggestWidget.foreground': colors.lightWhite,
      'editorSuggestWidget.selectedBackground': colors.backgroundMuted,
      'editorSuggestWidget.focusHighlightForeground': colors.burgundy,
      'editorSuggestWidget.highlightForeground': colors.burgundy,
      'editorHoverWidget.background': colors.background,
      'editorHoverWidget.foreground': colors.lightDark,
      'editorHoverWidget.border': `${colors.lightDark}38`,

      // Peek view colors
      'peekView.border': secondaryColor,
      'peekViewTitle.background': colors.background,
      'peekViewTitleLabel.foreground': colors.lightWhite,
      'peekViewTitleDescription.foreground': colors.lightDark,

      // Panel colors
      'panel.background': colors.background,
      'panelTitle.inactiveForeground': colors.lightDark,

      // Status Bar colors
      'statusBar.background': colors.background,
      'statusBar.foreground': colors.lightDark,
      'statusBar.debuggingBackground': colors.burgundy,
      'statusBar.debuggingForeground': colors.background,
      'statusBar.noFolderBackground': colors.background,
      'statusBarItem.hoverBackground': colors.burgundy,
      'statusBarItem.hoverForeground': colors.background,
      'statusBarItem.remoteBackground': colors.orange,
      'statusBarItem.remoteForeground': colors.background,
      'statusBarItem.prominentBackground': colors.orange,
      'statusBarItem.prominentForeground': colors.background,

      // Title Bar colors
      'titleBar.activeBackground': colors.background,
      'titleBar.activeForeground': colors.lightWhite,
      'titleBar.inactiveBackground': colors.background,
      'titleBar.inactiveForeground': colors.lightDark,

      // Menu Bar colors

      // Command Center colors
      'commandCenter.background': colors.backgroundMuted,
      'commandCenter.foreground': colors.lightDark,
      'commandCenter.border': `${colors.lightWhite}38`,
      'commandCenter.activeBorder': `${colors.lightWhite}38`,

      // Notification colors
      'notificationCenterHeader.background': colors.background,
      'notifications.background': colors.backgroundMuted,
      'notifications.foreground': colors.lightWhite,
      'notifications.border': `${colors.darkPurple}A0`,
      'notificationsErrorIcon.foreground': errorColor,
      'notificationsWarningIcon.foreground': warningColor,
      'notificationsInfoIcon.foreground': infoColor,

      // Extensions colors
      'extensionIcon.verifiedForeground': primaryColor,

      // Integrated Terminal colors
      'terminal.background': colors.background,
      'terminal.foreground': colors.lightWhite,
      'terminalCursor.foreground': colors.yellow,
      'terminal.selectionBackground': `${colors.purple}38`,
      'terminal.ansiBlack': colors.backgroundMuted,
      'terminal.ansiRed': colors.burgundy,
      'terminal.ansiGreen': colors.green,
      'terminal.ansiYellow': colors.yellow,
      'terminal.ansiBlue': colors.purple,
      'terminal.ansiMagenta': colors.pink,
      'terminal.ansiCyan': colors.darkPurple,
      'terminal.ansiWhite': colors.lightWhite,
      'terminal.ansiBrightBlack': colors.lightDark,
      'terminal.ansiBrightRed': colors.burgundy,
      'terminal.ansiBrightGreen': colors.green,
      'terminal.ansiBrightYellow': colors.yellow,
      'terminal.ansiBrightBlue': colors.purple,
      'terminal.ansiBrightMagenta': colors.pink,
      'terminal.ansiBrightCyan': colors.darkPurple,
      'terminal.ansiBrightWhite': colors.lightWhite,

      // Debug colors
      'debugToolBar.background': colors.backgroundMuted,

      // Welcome page colors
      'welcomePage.background': colors.backgroundSubtle,

      // Git colors
      'gitDecoration.addedResourceForeground': `${colors.green}CC`,
      'gitDecoration.modifiedResourceForeground': colors.purple,
      'gitDecoration.deletedResourceForeground': colors.burgundy,
      'gitDecoration.stageModifiedResourceForeground': `${colors.purple}CC`,
      'gitDecoration.stageDeletedResourceForeground': `${colors.burgundy}CC`,
      'gitDecoration.untrackedResourceForeground': colors.green,
      'gitDecoration.ignoredResourceForeground': `${colors.lightDark}80`,
      'gitDecoration.conflictingResourceForeground': colors.yellow,

      // Settings
      'settings.headerForeground': colors.yellow,
      'settings.modifiedItemIndicator': colors.orange,

      // Breadcrumbs colors
      'breadcrumb.foreground': colors.lightDark,
      'breadcrumb.focusForeground': colors.yellow,
      'breadcrumb.activeSelectionForeground': colors.pink,
      'breadcrumb.background': colors.backgroundSubtle,

      // Symbol Icons colors
      'symbolIcon.arrayForeground': colors.purple,
      'symbolIcon.booleanForeground': colors.orange,
      'symbolIcon.classForeground': colors.yellow,
      'symbolIcon.colorForeground': colors.pink,
      'symbolIcon.constantForeground': colors.yellow,
      'symbolIcon.constructorForeground': colors.orange,
      'symbolIcon.enumeratorForeground': colors.yellow,
      'symbolIcon.enumeratorMemberForeground': colors.yellow,
      'symbolIcon.eventForeground': colors.pink,
      'symbolIcon.fieldForeground': colors.beige,
      'symbolIcon.fileForeground': colors.orange,
      'symbolIcon.folderForeground': colors.yellow,
      'symbolIcon.functionForeground': colors.pink,
      'symbolIcon.interfaceForeground': colors.yellow,
      'symbolIcon.keyForeground': colors.purple,
      'symbolIcon.keywordForeground': colors.purple,
      'symbolIcon.methodForeground': colors.pink,
      'symbolIcon.moduleForeground': colors.orange,
      'symbolIcon.namespaceForeground': colors.yellow,
      'symbolIcon.nullForeground': colors.burgundy,
      'symbolIcon.numberForeground': colors.orange,
      'symbolIcon.objectForeground': colors.beige,
      'symbolIcon.operatorForeground': colors.yellow,
      'symbolIcon.packageForeground': colors.green,
      'symbolIcon.propertyForeground': colors.lightWhite,
      'symbolIcon.referenceForeground': colors.pink,
      'symbolIcon.snippetForeground': colors.green,
      'symbolIcon.stringForeground': colors.beige,
      'symbolIcon.structForeground': colors.yellow,
      'symbolIcon.textForeground': colors.beige,
      'symbolIcon.typeParameterForeground': colors.yellow,
      'symbolIcon.unitForeground': colors.orange,
      'symbolIcon.variableForeground': colors.lightWhite,

      // Debug Icons colors
      'debugIcon.breakpointForeground': colors.pink,
      'debugIcon.startForeground': colors.yellow,
    },
    tokenColors: [
      {
        name: 'Comments',
        scope: ['comment'],
        settings: {foreground: colors.lightDark, fontStyle: 'italic'}
      },
      {
        name: 'Deletions and invalid syntax',
        scope: ['invalid', 'markup.deleted'],
        settings: {foreground: colors.burgundy, fontStyle: ''}
      },
      {
        name: 'Deprecated syntax',
        scope: ['invalid.deprecated'],
        settings: {foreground: colors.lightDark, fontStyle: 'strikethrough'}
      },
      {
        name: 'Keywords',
        scope: ['keyword', 'storage.type', 'storage.modifier'],
        settings: {foreground: colors.purple, fontStyle: 'italic'}
      },
      {
        name: 'Control flow',
        scope: [
          'keyword.control.flow',
          'keyword.control.conditional',
          'keyword.control.loop',
          'keyword.control.trycatch',
          'keyword.control.exception',
          'keyword.control.switch',
        ],
        settings: {foreground: colors.darkPurple, fontStyle: 'italic'}
      },
      {
        name: 'Operators and member access',
        scope: ['keyword.operator', 'punctuation.accessor', 'punctuation.separator.period.python'],
        settings: {foreground: colors.darkPurple, fontStyle: ''}
      },
      {
        name: 'Syntax delimiters',
        scope: [
          'punctuation.section',
          'punctuation.separator',
          'punctuation.terminator',
        ],
        settings: {foreground: colors.lightDark, fontStyle: ''}
      },
      {
        name: 'Strings',
        scope: ['string', 'punctuation.definition.string'],
        settings: {foreground: colors.beige, fontStyle: ''}
      },
      {
        name: 'Escapes',
        scope: ['constant.character.escape'],
        settings: {foreground: colors.burgundy, fontStyle: ''}
      },
      {
        name: 'Embedded expressions',
        scope: ['meta.embedded', 'meta.interpolation', 'meta.template.expression'],
        settings: {foreground: colors.beige, fontStyle: ''}
      },
      {
        name: 'Interpolation markers',
        scope: [
          'punctuation.definition.template-expression',
          'punctuation.definition.interpolation',
          'punctuation.section.embedded',
        ],
        settings: {foreground: colors.burgundy, fontStyle: ''}
      },
      {
        name: 'Numbers',
        scope: ['constant.numeric'],
        settings: {foreground: colors.orange, fontStyle: ''}
      },
      {
        name: 'Booleans',
        scope: ['constant.language.boolean'],
        settings: {foreground: colors.orange, fontStyle: ''}
      },
      {
        name: 'Named constants',
        scope: ['constant.other', 'support.constant'],
        settings: {foreground: colors.orange, fontStyle: ''}
      },
      {
        name: 'Language constants',
        scope: ['constant.language'],
        settings: {foreground: colors.burgundy, fontStyle: ''}
      },
      {
        name: 'Primitive types',
        scope: ['entity.name.type', 'storage.type.primitive', 'support.type'],
        settings: {foreground: colors.yellow, fontStyle: ''}
      },
      {
        name: 'Classes',
        scope: [
          'entity.name.class',
          'entity.name.type.class',
          'entity.name.type.interface',
          'entity.name.type.enum',
          'entity.other.inherited-class',
          'storage.type.struct',
          'support.class',
        ],
        settings: {foreground: colors.yellow, fontStyle: ''}
      },
      {
        name: 'Namespaces and type parameters',
        scope: [
          'entity.name.namespace',
          'entity.name.type.module',
          'entity.name.type.parameter',
          'entity.name.type.type-parameter',
          'meta.type.parameters entity.name.type',
          'support.module',
        ],
        settings: {foreground: colors.yellow, fontStyle: ''}
      },
      {
        name: 'Functions and methods',
        scope: [
          'entity.name.function',
          'entity.name.function.member',
          'support.function',
          'variable.function',
          'meta.function-call.generic.python',
        ],
        settings: {foreground: colors.pink, fontStyle: ''}
      },
      {
        name: 'Decorators and annotations',
        scope: [
          'meta.decorator',
          'entity.name.function.decorator',
          'entity.name.type.annotation',
          'punctuation.definition.decorator',
        ],
        settings: {foreground: colors.burgundy, fontStyle: ''}
      },
      {
        name: 'Enum members',
        scope: ['variable.other.enummember', 'constant.other.enum'],
        settings: {foreground: colors.darkPurple, fontStyle: ''}
      },
      {
        name: 'Variables',
        scope: ['variable', 'variable.other.readwrite', 'entity.name.variable'],
        settings: {foreground: colors.lightWhite, fontStyle: ''}
      },
      {
        name: 'Constant variables',
        scope: ['variable.other.constant', 'variable.other.constant.property'],
        settings: {foreground: colors.beige, fontStyle: ''}
      },
      {
        name: 'Parameters',
        scope: ['variable.parameter'],
        settings: {foreground: colors.orange, fontStyle: ''}
      },
      {
        name: 'Properties',
        scope: [
          'support.variable.property',
          'variable.other.property',
          'variable.object.property',
          'meta.object-literal.key',
        ],
        settings: {foreground: colors.lightWhite, fontStyle: ''}
      },
      {
        name: 'Macros',
        scope: ['entity.name.function.preprocessor'],
        settings: {foreground: colors.burgundy, fontStyle: ''}
      },
      {
        name: 'self and this',
        scope: ['variable.language'],
        settings: {foreground: colors.purple, fontStyle: 'italic'}
      },
      {
        name: 'Regular expressions',
        scope: ['string.regexp'],
        settings: {foreground: colors.orange, fontStyle: ''}
      },
      {
        name: 'Regular expression operators',
        scope: [
          'keyword.operator.quantifier.regexp',
          'keyword.operator.or.regexp',
          'punctuation.definition.group.regexp',
          'punctuation.definition.character-class.regexp',
        ],
        settings: {foreground: colors.pink, fontStyle: ''}
      },
      {
        name: 'Markup tags',
        scope: ['entity.name.tag'],
        settings: {foreground: colors.purple, fontStyle: ''}
      },
      {
        name: 'Tag delimiters',
        scope: ['punctuation.definition.tag'],
        settings: {foreground: colors.darkPurple, fontStyle: ''}
      },
      {
        name: 'HTML attributes',
        scope: ['entity.other.attribute-name'],
        settings: {foreground: colors.orange, fontStyle: ''}
      },
      {
        name: 'CSS properties',
        scope: [
          'support.type.property-name',
          'support.type.vendored.property-name',
          'variable.css',
        ],
        settings: {foreground: colors.purple, fontStyle: ''}
      },
      {
        name: 'CSS selectors',
        scope: ['entity.other.attribute-name.class.css', 'entity.name.tag.css'],
        settings: {foreground: colors.orange, fontStyle: ''}
      },
      {
        name: 'CSS ID selectors',
        scope: ['entity.other.attribute-name.id.css'],
        settings: {foreground: colors.yellow, fontStyle: ''}
      },
      {
        name: 'CSS pseudo selectors',
        scope: [
          'entity.other.attribute-name.pseudo-class.css',
          'entity.other.attribute-name.pseudo-element.css',
        ],
        settings: {foreground: colors.darkPurple, fontStyle: ''}
      },
      {
        name: 'CSS at-rules',
        scope: ['keyword.control.at-rule'],
        settings: {foreground: colors.burgundy, fontStyle: 'italic'}
      },
      {
        name: 'CSS values',
        scope: [
          'constant.other.color',
          'support.constant.property-value',
          'support.constant.color',
        ],
        settings: {foreground: colors.lightWhite, fontStyle: ''}
      },
      {
        name: 'CSS units',
        scope: ['keyword.other.unit'],
        settings: {foreground: colors.burgundy, fontStyle: ''}
      },
      {
        name: 'Markdown headings',
        scope: ['markup.heading'],
        settings: {foreground: colors.purple, fontStyle: 'bold'}
      },
      {
        name: 'Markdown emphasis',
        scope: ['markup.bold'],
        settings: {foreground: colors.pink, fontStyle: 'bold'}
      },
      {
        name: 'Markdown italics',
        scope: ['markup.italic'],
        settings: {foreground: colors.beige, fontStyle: 'italic'}
      },
      {
        name: 'Combined Markdown emphasis',
        scope: ['markup.bold markup.italic', 'markup.italic markup.bold'],
        settings: {foreground: colors.pink, fontStyle: 'bold italic'}
      },
      {
        name: 'Markdown quotations',
        scope: ['markup.quote'],
        settings: {foreground: colors.orange, fontStyle: 'italic'}
      },
      {
        name: 'Markdown links',
        scope: ['markup.underline.link'],
        settings: {foreground: colors.pink, fontStyle: 'underline'}
      },
      {
        name: 'Markdown inline code and fence markers',
        scope: [
          'markup.inline.raw',
          'markup.fenced_code.block.markdown punctuation.definition.markdown',
        ],
        settings: {foreground: colors.yellow, fontStyle: ''}
      },
      {
        name: 'Markdown list markers',
        scope: ['punctuation.definition.list.begin.markdown'],
        settings: {foreground: colors.darkPurple, fontStyle: ''}
      },
      {
        name: 'Markdown strikethrough',
        scope: ['markup.strikethrough'],
        settings: {foreground: colors.lightDark, fontStyle: 'strikethrough'}
      },
      {
        name: 'Diff additions',
        scope: ['markup.inserted'],
        settings: {foreground: colors.green, fontStyle: ''}
      },
      {
        name: 'Diff changes',
        scope: ['markup.changed'],
        settings: {foreground: colors.orange, fontStyle: ''}
      },
    ],
    semanticHighlighting: true,
    semanticTokenColors: {
      namespace: { foreground: colors.yellow, italic: false },
      class: { foreground: colors.yellow, italic: false },
      enum: { foreground: colors.yellow, italic: false },
      interface: { foreground: colors.yellow, italic: false },
      struct: { foreground: colors.yellow, italic: false },
      typeParameter: { foreground: colors.orange, italic: false },
      type: { foreground: colors.yellow, italic: false },
      'type.defaultLibrary': { foreground: colors.yellow, italic: false },
      parameter: { foreground: colors.orange, italic: false },
      variable: { foreground: colors.lightWhite, italic: false },
      'variable.readonly': { foreground: colors.beige, italic: false },
      property: { foreground: colors.lightWhite, italic: false },
      'property.readonly': { foreground: colors.beige, italic: false },
      enumMember: { foreground: colors.darkPurple, italic: false },
      decorator: { foreground: colors.burgundy, italic: false },
      event: { foreground: colors.burgundy, italic: false },
      function: { foreground: colors.pink, italic: false },
      method: { foreground: colors.pink, italic: false },
      macro: { foreground: colors.burgundy, italic: false },
      label: { foreground: colors.yellow, italic: false },
      comment: { foreground: colors.lightDark, italic: true },
      string: { foreground: colors.beige, italic: false },
      // Keep the grammar's distinction between declarations and control flow.
      keyword: { italic: true },
      number: { foreground: colors.orange, italic: false },
      regexp: { foreground: colors.orange, italic: false },
      operator: { foreground: colors.darkPurple, italic: false },
      modifier: { foreground: colors.purple, italic: true },
    },
  };
}
